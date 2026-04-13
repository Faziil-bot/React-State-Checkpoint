import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    
    // Step 3: Initialize State
    this.state = {
      Person: {
        fullName: "John Doe",
        bio: "Full Stack Developer passionate about React",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Software Engineer"
      },
      shows: false,
      mountTime: 0
    };
  }

  // Step 4: Toggle Method
  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  };

  // Step 5: Lifecycle Methods for Timer
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState(prevState => ({
        mountTime: prevState.mountTime + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  // Step 6: Render Method
  render() {
    const { Person, shows, mountTime } = this.state;

    return (
      <div className="App" style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Profile App</h1>
        
        {/* Toggle Button */}
        <button 
          onClick={this.toggleShow}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer',
            marginBottom: '20px'
          }}
        >
          {shows ? 'Hide Profile' : 'Show Profile'}
        </button>

        {/* Conditional Rendering of Profile */}
        {shows && (
          <div style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '20px',
            maxWidth: '400px',
            margin: '0 auto',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <img 
              src={Person.imgSrc} 
              alt={Person.fullName}
              style={{ borderRadius: '50%', marginBottom: '15px' }}
            />
            <h2>{Person.fullName}</h2>
            <h3 style={{ color: '#666' }}>{Person.profession}</h3>
            <p>{Person.bio}</p>
          </div>
        )}

        {/* Time Interval Display */}
        <div style={{ marginTop: '30px', color: '#888' }}>
          <p>Component mounted since: <strong>{mountTime}</strong> seconds</p>
        </div>
      </div>
    );
  }
}

export default App;