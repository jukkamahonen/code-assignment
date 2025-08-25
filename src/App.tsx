import * as React from 'react';
import * as ReactDOM from 'react-dom';
import SimpleCounter from './SimpleCounter';

export const App: React.FC = () => {
  return (
    <main style={{ padding: 16 }}>
      <h1>React Starter</h1>
      <SimpleCounter />
    </main>
  );
};

// Mount the app into the root div from index.html
const root = document.getElementById('root');
if (root) {
  ReactDOM.render(<App />, root);
}

export default App;
