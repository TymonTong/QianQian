import { getExpert } from "./experts"

export const finalRoleCards = ([
  { id: "market", image: "8d6b9d47d1844358.png", width: 150, height: 112.5, offset: 0, top: 7.5 },
  { id: "social", image: "a758c7f42548dcb6.png", width: 173, height: 129.75, offset: 3.75, top: 7.5 },
  { id: "data", image: "b805e75ba34ffe04.png", width: 175, height: 131, offset: 2.5, top: 8 },
  { id: "content", image: "000ea51415247a8b.png", width: 167, height: 125, offset: 3.5, top: 5 },
] as const).map((card) => {
  const expert = getExpert(card.id)
  return { ...card, name: expert.name, role: expert.role }
})

