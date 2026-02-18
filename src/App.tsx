const App = () => {
	return (
		<>
			<div>
				<h3>Add new Entry</h3>
				<p style={{ color: 'red' }}>Error: Incorrect visibility: best ever</p>
				<p>
					date <input />
				</p>
				<p>
					visibility <input />
				</p>
				<p>
					weather <input />
				</p>
				<p>
					comment <input />
				</p>
				<button type='submit'>add</button>
			</div>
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
