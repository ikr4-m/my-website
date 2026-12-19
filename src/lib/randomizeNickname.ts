export const Nickname = [
  'ikr4m', 'ikram', 'munn', 'do4_1bu',
]

const randomizeNickname = (): string => {
  return Nickname[Math.floor(Math.random() * Nickname.length)]
}

export default randomizeNickname

