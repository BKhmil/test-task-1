import { useEffect, useState } from 'react';

const App = () => {
	const [state, setState] = useState<{ message: string }>({ message: '' });

	useEffect(() => {
		fetch('http://localhost:5000')
			.then((res) => res.json())
			.then((data) => setState(data));
	}, []);

	return (
		<div>
			<h1>{state.message || 'Loading...'}</h1>
		</div>
	);
};

export default App;
