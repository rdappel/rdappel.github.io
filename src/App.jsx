import Card from './components/Card.jsx'

const ryansMovies = [
	"The Matrix",
	"Inception",
	"Interstellar",
	"The Dark Knight",
]

const App = () => {
  return (
	<>
		<Card title="Ryan" rating={4}>
			<ul>
				{ryansMovies.map((movie, index) => <li key={index}>{movie}</li>)}
			</ul>
		</Card>
		<Card title="Jim" rating={3}>
			<h5>Test</h5>
		</Card>
	</>
  )
}

export default App
