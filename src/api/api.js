const URL = 'https://seakun-frontend-assessment.vercel.app/data.json'

export async function fetchOrders(){
  const res = await fetch(URL)
  if(!res.ok) throw new Error('Failed fetching data')
  const data = await res.json()
  // assume data is array
  return data
}
