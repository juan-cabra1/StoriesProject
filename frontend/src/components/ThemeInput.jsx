import { useState } from 'react';

function ThemeInput({ onSubmit }) {
    const [theme, setTheme] = useState('');
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!theme.trim()) {
            setError("Theme cannot be empty");
            return;
        }
        onSubmit(theme);
    }
    return <div className='theme-input-container'>
        <h2>Generate your Adventure</h2>
        <p>Enter a theme for your story</p>
        <form onSubmit={handleSubmit}>
            <div className="input-group">
                <input
                    type="text"
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    placeholder="Enter a theme (example: space adventure)"
                    className={error ? "input-error" : ""}
                />
                {error && <p className="error-text">{error}</p>}
                <button type="submit" className='generate-btn'>
                    Generate Story
                </button>
            </div>
        </form>
    </div>
}
export default ThemeInput;