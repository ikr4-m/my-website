import { Nickname } from './consts'

const randomizeNickname = (): string => {
  return Nickname[Math.floor(Math.random() * Nickname.length)]
}

export default randomizeNickname

