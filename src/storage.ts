import type { State } from './state.ts'
import { validateState, initial } from './state.ts'
import { ensure, freeze } from './quiz.ts'

type Native = {
  dialog:{open:(args:unknown)=>Promise<string|null>,save:(args:unknown)=>Promise<string|null>},
  fs:{readTextFile:(path:string)=>Promise<string>,writeTextFile:(path:string,data:string)=>Promise<void>,stat:(path:string)=>Promise<{size:number}>}
}
const native = (window as Window & {__TAURI__?:Native}).__TAURI__
const key='id.raisa.belajar.v1'
const max=4_000_000
export function load() {
  const raw=localStorage.getItem(key)
  if(raw===null) return initial
  const saved=validateState(JSON.parse(raw))
  // Replace the former built-in Basis Data class while preserving scores and teacher settings.
  if(saved.config.course.topic==='Basis Data' && saved.config.course.lessons.some(l=>l.id==='table')) {
    const migrated=validateState(freeze({...saved,
      config:{...saved.config,course:initial.config.course,
        setup:{...saved.config.setup,routes:initial.config.setup.routes}},
      read:[],draft:null,current:initial.config.course.lessons[0].id}))
    persist(migrated)
    return migrated
  }
  return saved
}
export function persist(state:State) {
  try {
    const raw=JSON.stringify(state)
    ensure(new Blob([raw]).size<=max,'Ruang data penuh. Ekspor cadangan sebelum mereset progres.')
    localStorage.setItem(key,raw)
  } catch(e) {
    if (e instanceof DOMException) throw Error('Gagal menyimpan. Periksa izin dan ruang penyimpanan. Ekspor cadangan sebelum mereset progres.')
    throw e
  }
}
export function clearStorage() { localStorage.removeItem(key) }
const filters=[{name:'JSON',extensions:['json']}]
export async function readJson(file:File|undefined,limit=max):Promise<string|null> {
  if(native) {
    const path=await native.dialog.open({multiple:false,filters})
    if (!path) return null
    const meta=await native.fs.stat(path)
    ensure(meta.size<=limit,'Berkas terlalu besar.')
    const text=await native.fs.readTextFile(path)
    ensure(new Blob([text]).size<=limit,'Berkas terlalu besar.')
    return text
  }
  if(!file) return null
  ensure(file.size<=limit && file.name.toLowerCase().endsWith('.json'),'Pilih berkas JSON sesuai batas ukuran.')
  return file.text()
}
export function pickFile():Promise<File|undefined> {
  if(native) return Promise.resolve(undefined)
  const input=document.createElement('input')
  input.type='file'
  input.accept='.json,application/json'
  return new Promise(resolve=>{
    input.onchange=()=>resolve(input.files?.[0])
    input.oncancel=()=>resolve(undefined)
    input.click()
  })
}
export async function download(name:string,value:unknown) {
  const text=JSON.stringify(value)
  if(native) {
    const path=await native.dialog.save({defaultPath:name,filters})
    if(!path) return false
    await native.fs.writeTextFile(path,text)
  } else {
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}))
    a.download=name
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),5000)
  }
  return true
}
