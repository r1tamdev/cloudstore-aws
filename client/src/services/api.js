import { fetchAuthSession } from "aws-amplify/auth";

const BASE_URL = import.meta.env.VITE_API_BASE_URL  

async function getToken() {
  const session = await fetchAuthSession()
  console.log('Session:', session)
  const token= session.tokens?.idToken?.toString()
  console.log('Token:', token)
  return token
}

async function authFetch(path,options ={}){
  const token = await getToken()
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token,
          ...options.headers
    }
  })
  if(!res.ok) throw new Error(`API error: ${res.status}`)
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