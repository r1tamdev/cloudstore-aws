import { fetchAuthSession } from "aws-amplify/auth";

const BASE_URL = import.meta.env.VITE_API_BASE_URL  

async function getToken() {
  const session = await fetchAuthSession()
  return session.tokens?.idToken?.toString()
}

async function authFetch(path,options ={}){
  const token = await getToken()
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      ...options.headers,
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  })
  if(!res.ok) throw new Error(`API error! status: ${res.status}`)
  return res.json()
}

export const listFiles = ()=> authFetch('/files')

export const getUploadURL = (filename,filetype) =>
  authFetch('/upload',{
    method:'POST',
    body: JSON.stringify({filename,filetype})
  })

  export const getDownloadURL = (filename) =>
    authFetch(`/download?filename=${encodeURIComponent(filename)}`)

  export const getShareURL = (filename) =>
    authFetch(`/share?filename=${encodeURIComponent(filename)}`)

  export const deleteFile = (filename) =>
    authFetch(`/delete?filename=${encodeURIComponent(filename)}`,{
      method : 'DELETE'
    })