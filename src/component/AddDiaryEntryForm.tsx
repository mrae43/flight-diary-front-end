import { useState } from 'react';

const AddDiaryEntryForm = () => {
	const [errorMessage, setErrorMessage] = useState('');
	const handleSubmit = () => {
		setErrorMessage('Error: Incorrect visibility: best ever');
	};
	return (
		<div>
			<h3>Add new Entry</h3>
			{errorMessage && (
				<p style={{ color: 'red' }}>
					{errorMessage}Error: Incorrect visibility: best ever
				</p>
			)}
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
