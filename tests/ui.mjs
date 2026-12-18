import { chromium, webkit } from 'playwright'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'

const server=createServer(async(req,res)=>{
  const file=req.url==='/'?'/index.html':req.url
  if(!/^\/[\w.-]+$/.test(file))return res.writeHead(404).end()
  try{
    const data=await readFile('dist'+file)
    const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.svg':'image/svg+xml'}
    res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'}).end(data)
  }catch{res.writeHead(404).end()}
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
async function scenario(engine,width,height) {
  const browser=await engine.launch()
  const page=await browser.newPage({viewport:{width,height},hasTouch:width<700})
  page.setDefaultTimeout(6000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const click=name=>page.getByRole('button',{name,exact:true}).click()
  const el=selector=>page.locator(selector)
  const shot=async name=>{
    const path=`screenshots/${engine.name()}-${width}-${name}.png`
    await page.screenshot({path,fullPage:true})
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path+' melebihi lebar layar')
  }
  try{
    await page.goto('http://127.0.0.1:'+server.address().port)
    await page.getByText('Basis Data',{exact:true}).waitFor()
    await shot('beranda')
    await click('Mulai belajar')
    await click('Tandai sudah dibaca')
    await shot('materi')
    await click('Mulai evaluasi')
    await click('Soal 4')
    await click('Kirim jawaban')
    await click('Periksa jawaban')
    await page.getByLabel('Satu catatan buku').check()
    await click('Berikutnya')
    for(const name of ['judul','kode','stok']) await page.getByLabel(name,{exact:true}).check()
    await shot('kuis')
    await page.reload()
    await click('Lanjutkan evaluasi')
    assert.equal(await el('input:checked').count(),3)
    await click('Berikutnya')
    await el('input[name=answer]').fill('5')
    await click('Berikutnya')
    await el('input[name=answer]').fill('STOK')
    await click('Kirim jawaban')
    await click('Kirim evaluasi')
    assert.match(await el('.score').innerText(),/^100/)
    await shot('hasil')
    await click('Baca materi')
    assert.equal(await el('h1').innerText(),'Kunci dan relasi tabel')
    await click('Progres')
    assert.ok(await el('main').innerText().then(t=>t.includes('1 dari 4 modul tuntas')))
    await click('Ganti tema')
    await shot('progres')
    await click('Pengaturan')
    await click('Bank soal')
    await click('Tambah soal')
    await el('dialog [name=prompt]').fill('Soal uji sementara')
    await el('dialog [name=option]').nth(0).fill('Benar')
    await el('dialog [name=option]').nth(1).fill('Salah')
    await el('dialog [name=correct]').first().check()
    await el('dialog [name=explanation]').fill('Pembahasan uji')
    await shot('penyunting')
    await click('Simpan soal')
    await el('.editrow').filter({hasText:'Soal uji sementara'}).getByRole('button',{name:'Edit soal'}).click()
    await el('dialog [name=kind]').selectOption('text')
    await el('dialog [name=keys]').fill('SQL')
    await click('Simpan soal')
    await el('.editrow').filter({hasText:'Soal uji sementara'}).getByRole('button',{name:'Hapus soal'}).click()
    await page.locator('dialog').getByRole('button',{name:'Hapus soal'}).click()
    assert.equal(await page.getByText(/Soal uji sementara/).count(),0)
    await click('Penilaian')
    await el('input[name=pass]').fill('85')
    await click('Simpan perubahan')
    await click('Model')
    await click('Lihat contoh')
    await click('Atur parameter')
    await el('dialog [name=title1]').fill('Latihan hasil uji')
    await click('Terapkan ke editor')
    await click('Uji prediksi')
    await click('Jalankan prediksi')
    assert.match(await el('#prediction').innerText(),/Latihan hasil uji/)
    await click('Batal')
    await el('select[name=mode]').selectOption('model')
    await click('Simpan pengaturan model')
    await shot('model')
    await click('Data & tema')
    const pending=page.waitForEvent('download')
    await click('Ekspor cadangan')
    const data=await readFile(await (await pending).path())
    assert.equal(JSON.parse(data).config.policy.pass,85)
    await click('Reset progres')
    await el('dialog').getByRole('button',{name:'Reset progres'}).click()
    await click('Hasil Belajar')
    await page.getByText('Belum ada hasil').waitFor()
    await click('Pengaturan')
    await click('Data & tema')
    const choose=page.waitForEvent('filechooser')
    await click('Pulihkan data')
    await (await choose).setFiles({name:'test.json',mimeType:'application/json',buffer:data})
    await click('Ganti data')
    await click('Hasil Belajar')
    assert.match(await el('.score').innerText(),/^100/)
    assert.deepEqual(errors,[])
    console.log(engine.name(),width,height,'lulus')
  }catch(e){
    console.error(errors,await page.locator('body').innerText().then(t=>t.slice(-1200)))
    await page.screenshot({path:'screenshots/kegagalan.png'})
    throw e
  }finally{await browser.close()}
}
try {
  for(const [engine,w,h] of [[chromium,1280,800],[chromium,390,844],[webkit,1024,680],[webkit,360,760]]) {
    await scenario(engine,w,h)
  }
}finally{server.close()}
