import AddDiaryEntryForm from './component/AddDiaryEntryForm';

const App = () => {
	return (
		<>
			<AddDiaryEntryForm />
			<div>
				<h3>Diary Entries</h3>
				<div>
					<h5>2017-01-01</h5>
					<p>visibility: poor</p>
					<p>weather: rainy</p>
				</div>
				<div>
					<h5>2017-04-01</h5>
					<p>visibility: good</p>
					<p>weather: sunny</p>
				</div>
			</div>
		</>
	);
};

export default App;
