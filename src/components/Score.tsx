import type { IScore } from "../../utils/types.js"

function Score({ score, date }: IScore) {
  return (
	<li>{date} | {score}/100</li>
  )
}
export default Score