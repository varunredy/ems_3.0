import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaCheck } from 'react-icons/fa';
import './LoginPage.css';

function LoginPage() {
  const [tab, setTab] = useState('employee');
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ✅ Use fallback URL if env variable not defined
  const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";

  const handleLogin = async () => {
    setError('');
    setLoading(true);

    try {
      // 🚀 MOCK LOGIN FOR TESTING WITHOUT DB
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate delay
      
      let mockUser;
      if (tab === 'admin') {
        if (employeeId === 'admin' && password === 'admin') {
          mockUser = { id: 'admin-1', employee_id: 'admin', name: 'Mock Admin', role: 'admin' };
        } else {
          throw new Error('Invalid Admin credentials. Try ID: admin, Pass: admin');
        }
      } else {
        if (employeeId === 'emp123' && password === 'password') {
          mockUser = { id: 'emp-1', employee_id: 'emp123', name: 'Mock Employee', role: 'employee' };
        } else {
          throw new Error('Invalid Employee credentials. Try ID: emp123, Pass: password');
        }
      }

      const mockToken = 'mock-test-token-123';

      localStorage.setItem('token', mockToken);
      localStorage.setItem('user', JSON.stringify(mockUser));

      if (mockUser.role === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/employee-dashboard');
      }
    } catch (err) {
      console.error('❌ Login error:', err);
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleLogin();
  };

  return (
    <div className="login-page">
      {/* Left Branding Panel */}
      <div className="login-branding">
        <div className="login-branding-content">
          <div className="login-branding-logo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h1>ISAR <span>EMS</span></h1>
          <p>Enterprise-grade employee management platform. Streamline attendance, tasks, leaves, and analytics — all in one place.</p>
          
          <div className="login-features">
            <div className="login-feature-item">
              <div className="login-feature-icon"><FaCheck /></div>
              <span>Real-time attendance tracking with WiFi verification</span>
            </div>
            <div className="login-feature-item">
              <div className="login-feature-icon"><FaCheck /></div>
              <span>Smart leave management with auto-approval workflows</span>
            </div>
            <div className="login-feature-item">
              <div className="login-feature-icon"><FaCheck /></div>
              <span>Task tracking with productivity analytics</span>
            </div>
            <div className="login-feature-item">
              <div className="login-feature-icon"><FaCheck /></div>
              <span>Detailed reports & CSV exports</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="login-form-panel">
        <div className="login-card">
          <div className="login-card-header">
            <h2>Welcome back</h2>
            <p>Sign in to your account to continue</p>
          </div>

          <div className="tab-buttons">
            <button
              className={tab === 'employee' ? 'active' : ''}
              onClick={() => setTab('employee')}
            >
              Employee
            </button>
            <button
              className={tab === 'admin' ? 'active' : ''}
              onClick={() => setTab('admin')}
            >
              Admin
            </button>
          </div>

          <div className="login-input-group">
            <label>Employee ID</label>
            <input
              type="text"
              placeholder="Enter your employee ID"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          <div className="login-input-group">
            <label>Password</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <span
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? 'Hide Password' : 'Show Password'}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          <button 
            className="login-submit-btn" 
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          {error && <p className="error-msg">{error}</p>}

          <div className="login-footer">
            <p>Powered by ISAR — Indian Scientific Aerospace & Robotics</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
