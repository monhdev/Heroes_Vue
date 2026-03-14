

export const getCharacters = async () => {
  const response = await fetch('https://dragonball-api.com/api/characters')
  const data = await response.json()
  const { items } = data
  console.log(data)
  return items
}







