import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    let tempErrors = {};

    if (!formData.name.trim()) {
      tempErrors.name = "Name is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      tempErrors.email = "Email address is required";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Invalid email format";
    }

    if (!formData.username) {
      tempErrors.username = "Username is required";
    } else if (formData.username.includes(' ')) {
      tempErrors.username = "Username must contain no spaces";
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
    if (!formData.password) {
      tempErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      tempErrors.password = "Password must be at least 8 characters long";
    } else if (!passwordRegex.test(formData.password)) {
      tempErrors.password = "Password must contain at least 1 uppercase letter, 1 lowercase letter, 1 digit, and a special character from (* @ % $ #)";
    }

    if (!formData.confirmPassword) {
      tempErrors.confirmPassword = "Confirm password is required";
    } else if (formData.password !== formData.confirmPassword) {
      tempErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      alert(JSON.stringify(formData, null, 2));
      navigate('/');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-base-100 p-8 rounded-2xl shadow-2xl border border-gray-200 mt-6">
      <h2 className="text-2xl font-black mb-6 text-center text-primary">Register Form</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        
        <div className="flex flex-col w-full">
          <label className="text-sm font-bold mb-1 text-left block">Name</label>
          <input 
            type="text" 
            name="name" 
            placeholder="Enter your full name"
            value={formData.name} 
            onChange={handleChange} 
            className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`} 
          />
          {errors.name && <p className="text-error text-xs mt-1 text-left">{errors.name}</p>}
        </div>

        <div className="flex flex-col w-full">
          <label className="text-sm font-bold mb-1 text-left block">Email Address</label>
          <input 
            type="email" 
            name="email" 
            placeholder="example@domain.com"
            value={formData.email} 
            onChange={handleChange} 
            className={`input input-bordered w-full ${errors.email ? 'input-error' : ''}`} 
          />
          {errors.email && <p className="text-error text-xs mt-1 text-left">{errors.email}</p>}
        </div>

        <div className="flex flex-col w-full">
          <label className="text-sm font-bold mb-1 text-left block">Username</label>
          <input 
            type="text" 
            name="username" 
            placeholder="e.g. ahmed123 (No spaces)"
            value={formData.username} 
            onChange={handleChange} 
            className={`input input-bordered w-full ${errors.username ? 'input-error' : ''}`} 
          />
          {errors.username && <p className="text-error text-xs mt-1 text-left">{errors.username}</p>}
        </div>

        <div className="flex flex-col w-full">
          <label className="text-sm font-bold mb-1 text-left block">Password</label>
          <input 
            type="password" 
            name="password" 
            placeholder="Min. 8 chars (e.g. P@ssword1234)"
            value={formData.password} 
            onChange={handleChange} 
            className={`input input-bordered w-full ${errors.password ? 'input-error' : ''}`} 
          />
          {errors.password && <p className="text-error text-xs mt-1 text-left max-w-full leading-relaxed">{errors.password}</p>}
        </div>

        <div className="flex flex-col w-full">
          <label className="text-sm font-bold mb-1 text-left block">Confirm Password</label>
          <input 
            type="password" 
            name="confirmPassword" 
            placeholder="Re-enter your password"
            value={formData.confirmPassword} 
            onChange={handleChange} 
            className={`input input-bordered w-full ${errors.confirmPassword ? 'input-error' : ''}`} 
          />
          {errors.confirmPassword && <p className="text-error text-xs mt-1 text-left">{errors.confirmPassword}</p>}
        </div>

        <button type="submit" className="btn bg-green-600 hover:bg-green-700 text-white font-bold w-full mt-2 border-none">
          Register
        </button>
      </form>
    </div>
  );
}