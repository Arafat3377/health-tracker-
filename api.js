// api.js - للتواصل مع الخادم المحلي (PHP files under backend/)
const API_URL = 'http://localhost/health-tracker/backend';

// ==================== Users API ====================
async function registerUser(email, password, name) {
    try {
        const response = await fetch(`${API_URL}/register.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, name })
        });
        return await response.json();
    } catch (error) {
        console.error('Registration error:', error);
        return { error: 'Connection error. Could not reach PHP backend.' };
    }
}

async function loginUser(email, password) {
    try {
        const response = await fetch(`${API_URL}/login.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        return await response.json();
    } catch (error) {
        console.error('Login error:', error);
        return { error: 'Connection error. Could not reach PHP backend.' };
    }
}

// ==================== Health Data API ====================
async function saveHealthData(userId, data) {
    try {
        const response = await fetch(`${API_URL}/add_entry.php`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ userId, ...data })
        });
        return await response.json();
    } catch (error) {
        console.error('Save error:', error);
        return { error: 'Connection error. Could not reach add_entry.php' };
    }
}

async function getHealthData(userId) {
    try {
        const response = await fetch(`${API_URL}/get_entries.php?userId=${encodeURIComponent(userId)}`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        return await response.json();
    } catch (error) {
        console.error('Fetch error:', error);
        return [];
    }
}

// ==================== Notes API ====================
async function saveNote(userId, content) {
    try {
        const response = await fetch(`${API_URL}/notes`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ userId, content })
        });
        return await response.json();
    } catch (error) {
        console.error('Save note error:', error);
        return { error: 'Connection error' };
    }
}

async function getNotes(userId) {
    try {
        const response = await fetch(`${API_URL}/notes/${userId}`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        return await response.json();
    } catch (error) {
        console.error('Fetch notes error:', error);
        return [];
    }
}

// ==================== Reminders API ====================
async function saveReminder(userId, reminder) {
    try {
        const response = await fetch(`${API_URL}/reminders`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ userId, ...reminder })
        });
        return await response.json();
    } catch (error) {
        console.error('Save reminder error:', error);
        return { error: 'Connection error' };
    }
}

async function getReminders(userId) {
    try {
        const response = await fetch(`${API_URL}/reminders/${userId}`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        return await response.json();
    } catch (error) {
        console.error('Fetch reminders error:', error);
        return [];
    }
}

async function deleteReminder(reminderId) {
    try {
        const response = await fetch(`${API_URL}/reminders/${reminderId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        return await response.json();
    } catch (error) {
        console.error('Delete reminder error:', error);
        return { error: 'Connection error' };
    }
}
// ==================== Users API ====================
// Note: keep only one set of register/login functions above. The ones below were duplicates and
// have been removed to avoid conflicting definitions.