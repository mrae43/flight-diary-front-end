import React, { useState } from 'react';
import type { Visibility, Weather } from '../types/diary';

const AddDiaryEntryForm = () => {
	const [date, setDate] = useState('');
	const [weather, setWeather] = useState<Weather>('sunny');
	const [visibility, setVisibility] = useState<Visibility>('great');
	const [comment, setComment] = useState('');
	const [errorMessage, setErrorMessage] = useState('');
	const handleSubmit = (event: React.SubmitEvent) => {
		event.preventDefault();
		console.log({ date, weather, visibility, comment });
		setErrorMessage('Error: Incorrect visibility: best ever');
	};
	return (
		<div>
			<h3>Add new Entry</h3>
			{errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
			<form onSubmit={handleSubmit}>
				<p>
					date{' '}
					<input
						type='date'
						value={date}
						onChange={(e) => setDate(e.target.value)}
					/>
				</p>
				<p>
					visibility{' '}
					<select
						value={visibility}
						onChange={(e) => setVisibility(e.target.value as Visibility)}>
						<option value='great'>great</option>
						<option value='good'>good</option>
						<option value='ok'>ok</option>
						<option value='poor'>poor</option>
					</select>
				</p>
				<p>
					weather{' '}
					<select
						value={weather}
						onChange={(e) => setWeather(e.target.value as Weather)}>
						<option value='sunny'>sunny</option>
						<option value='rainy'>rainy</option>
						<option value='cloudy'>cloudy</option>
						<option value='stormy'>stormy</option>
					</select>
				</p>
				<p>
					comment{' '}
					<input value={comment} onChange={(e) => setComment(e.target.value)} />
				</p>
				<button type='submit'>add</button>
			</form>
		</div>
	);
};

export default AddDiaryEntryForm;
