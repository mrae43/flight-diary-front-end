const AddDiaryEntryForm = () => {
	const handleSubmit = () => {};
	return (
		<div>
			<h3>Add new Entry</h3>
			<p style={{ color: 'red' }}>Error: Incorrect visibility: best ever</p>
			<form onSubmit={handleSubmit}>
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
			</form>
		</div>
	);
};

export default AddDiaryEntryForm;
