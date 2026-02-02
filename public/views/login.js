import { auth } from '../js/auth.js';
import { router } from '../js/router.js';

export function renderLogin() {
    const app = document.getElementById('app');
    //render content
    app.innerHTML = `
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-logo">
                </div>
                
                <h1 class="auth-title">Welcome back</h1>
                <p class="auth-subtitle">Enter your credentials to access the platform</p>
                
                <form id="loginForm">
                    <div class="form-group">
                        <label for="email" class="form-label">Email</label>
                        <input 
                            type="email" 
                            class="form-control" 
                            id="email" 
                            placeholder="student@riwi.com"
                            required
                        >
                    </div>
                    
                    <div class="form-group">
                        <label for="password" class="form-label">Password</label>
                        <input 
                            type="password" 
                            class="form-control" 
                            id="password" 
                            placeholder="••••••••"
                            required
                        >
                    </div>
                    
                    <div class="forgot-password">
                        <a href="#">Forgot password?</a>
                    </div>
                    
                    <div id="errorMessage" class="alert alert-danger d-none"></div>
                    
                    <button type="submit" class="btn btn-primary">
                        Sign in
                    </button>
                    
                    <div class="auth-link">
                        Don't have an account? <a href="#" id="registerLink">Register</a>
                        <hr>
                        <p> admin test: admin@riwi.com  pass: admin </p>
                        <p> User test: user@riwi.com  pass: user </p>

                    </div>
                </form>
                
            </div>
        </div>
    `;
 // add Listeners
    const form = document.getElementById('loginForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('errorMessage');
        //error handling
        try {
            const session = await auth.login(email, password);
            
            if (session.role === 'admin') {
                router.navigate('/admin/dashboard');
            } else {
                router.navigate('/user/dashboard');
            }
        } catch (error) {
            errorDiv.textContent = error.message;
            errorDiv.classList.remove('d-none');
        }
    });
   // listener and prevent default 
    document.getElementById('registerLink').addEventListener('click', (e) => {
        e.preventDefault();
        router.navigate('/register');
    });
}
