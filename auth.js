// auth.js
const auth = {
    user: JSON.parse(localStorage.getItem('user')) || null,

    init: function() {
        this.updateAuthLinks();
        // Event listener for logout buttons (dynamic binding for safety)
        document.addEventListener('click', (event) => {
            if (event.target && event.target.matches('a[data-action="logout"]')) {
                event.preventDefault();
                this.logout();
            }
        });
    },

    updateAuthLinks: function() {
        const authLinksElements = document.querySelectorAll('#auth-links, #auth-links-mobile');
        const userLinksElements = document.querySelectorAll('#user-links, #user-links-mobile');
        const profileNameElements = document.querySelectorAll('#user-profile-name');

        if (this.user && this.user.email) {
            authLinksElements.forEach(link => link.classList.add('hidden'));
            userLinksElements.forEach(link => link.classList.remove('hidden'));
            profileNameElements.forEach(el => {
                if (el) el.textContent = this.user.name || this.user.email;
            });
        } else {
            authLinksElements.forEach(link => link.classList.remove('hidden'));
            userLinksElements.forEach(link => link.classList.add('hidden'));
        }
    },

    login: function(email, password) {
        // Simulated login logic
        // In a real app, you'd send this to a server
        this.user = { email, name: email.split('@')[0], profilePic: '' }; // Simple name from email
        localStorage.setItem('user', JSON.stringify(this.user));
        this.updateAuthLinks();
        alert('Login berhasil!');
        window.location.href = 'index.html'; // Redirect to homepage or dashboard
    },

    logout: function() {
        this.user = null;
        localStorage.removeItem('user');
        this.updateAuthLinks();
        alert('Anda telah logout.');
        window.location.href = 'index.html';
    },

    register: function(name, email, password) {
        // Simulated registration logic
        // In a real app, you'd send this to a server
        // For demonstration, assume registration is successful and then redirect to login
        alert('Registrasi berhasil! Silakan login.');
        window.location.href = 'login.html';
    },

    updateProfile: function(name, profilePic) {
        if (this.user) {
            this.user.name = name || this.user.name;
            this.user.profilePic = profilePic || this.user.profilePic;
            localStorage.setItem('user', JSON.stringify(this.user));
            this.updateAuthLinks(); // Update UI after profile change
            alert('Profil berhasil diperbarui!');
        }
    }
};

// Expose functions to global scope for onclick attributes or direct calls from HTML
window.auth = auth; // Expose the auth object itself
window.loginUser = (email, password) => auth.login(email, password);
window.registerUser = (name, email, password, confirmPassword) => {
    if (password === confirmPassword) {
        auth.register(name, email, password);
    } else {
        alert('Password tidak cocok.');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    auth.init();
});