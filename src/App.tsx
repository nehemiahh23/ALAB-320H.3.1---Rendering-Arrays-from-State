import { useState } from 'react'
import data from "../utils/data.js"
import Learner from './components/Learner.js'
import type { ILearner } from "../utils/types.js"
import './App.css'

function App() {
	const [learners, setLearners] = useState<ILearner[]>(data.learners)

	return (
		<>
			{ learners.map((l: ILearner) => <Learner name={l.name} bio={l.bio} scores={l.scores} />) }
		</>
	)
}

export default App
