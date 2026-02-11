import Score from "./Score.js"
import type { ILearner, IScore } from "../../utils/types.js"

function Learner({ name, bio, scores }: ILearner) {


	return (
	<>
		<h2>{name}</h2>
		<p>{bio}</p>
		<h3>Scores: </h3>
		<ul>
			{ scores.map((s: IScore) => <Score date={s.date} score={s.score} />) }
		</ul>
	</>
	)
}
export default Learner