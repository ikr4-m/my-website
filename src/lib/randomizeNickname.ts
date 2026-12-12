const randomizeNickname = (): string => {
  const nickname = [
    'ikr4m', 'ikram', 'munn', 'do4_1bu',
  ]
  return nickname[Math.floor(Math.random() * nickname.length)]
}

export default randomizeNickname

