import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import './App.css';
import AuthInit from './components/AuthInit/AuthInit';
import router from './router';
import { store } from './store/store';

const App = () => {
	return (
		<Provider store={store}>
			<AuthInit />
			<RouterProvider router={router} />
		</Provider>
	);
};

export default App;
