const USERS_PER_PAGE = 10;
let currentPage = 1;
let allUsers = [];
let isLoading = false;

// Elementos HTML
const userList = document.getElementById('user-list');
const userDetails = document.getElementById('user-details');
const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error');
const paginationEl = document.getElementById('pagination');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const pageInfo = document.getElementById('page-info');

// 1. BUSCAR USUÁRIOS DA API
async function fetchUsers() {
    try {
        showLoading(true);
        hideError();
        
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error(`Erro HTTP! Status: ${response.status}`);
        
        allUsers = await response.json();
        currentPage = 1;
        displayUsers();
        
    } catch (error) {
        console.error('Erro:', error);
        showError('❌ Falha ao carregar usuários. Verifique sua internet.');
    } finally {
        showLoading(false);
    }
}

// 2. MOSTRAR USUÁRIOS NA PÁGINA ATUAL
function displayUsers() {
    const start = (currentPage - 1) * USERS_PER_PAGE;
    const end = start + USERS_PER_PAGE;
    const pageUsers = allUsers.slice(start, end);
    
    userList.innerHTML = '';
    
    if (pageUsers.length === 0) {
        userList.innerHTML = '<li style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">Nenhum usuário encontrado</li>';
        updatePagination();
        return;
    }
    
    pageUsers.forEach(user => {
        const li = document.createElement('li');
        li.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Empresa:</strong> ${user.company.name}</p>
        `;
        li.onclick = () => showUserDetails(user);
        userList.appendChild(li);
    });
    
    updatePagination();
    paginationEl.style.display = 'flex';
}

// 3. MOSTRAR DETALHES DO USUÁRIO
function showUserDetails(user) {
    userDetails.innerHTML = `
        <h2>${user.name}</h2>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div>
                <p><strong>📧 Email:</strong> ${user.email}</p>
                <p><strong>📱 Telefone:</strong> ${user.phone}</p>
                <p><strong>🌐 Site:</strong> <a href="http://${user.website}" target="_blank">${user.website}</a></p>
            </div>
            <div>
                <p><strong>🏢 Empresa:</strong> ${user.company.name}</p>
                <p><strong>📍 Endereço:</strong><br>${user.address.street}, ${user.address.suite}<br>${user.address.city} - ${user.address.zipcode}</p>
            </div>
        </div>
        <button onclick="hideUserDetails()" style="margin-top: 20px; padding: 10px 20px; background: #6c757d; color: white; border: none; border-radius: 5px; cursor: pointer;">❌ Fechar</button>
    `;
}

// 4. ESCONDER DETALHES
function hideUserDetails() {
    userDetails.innerHTML = '';
}

// 5. ATUALIZAR PAGINAÇÃO
function updatePagination() {
    const totalPages = Math.ceil(allUsers.length / USERS_PER_PAGE);
    pageInfo.textContent = `Página ${currentPage} de ${totalPages}`;
    
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages || totalPages === 0;
}

// 6. BOTÕES DE PAGINAÇÃO
prevBtn.onclick = () => { if (currentPage > 1) { currentPage--; displayUsers(); } };
nextBtn.onclick = () => {
    const totalPages = Math.ceil(allUsers.length / USERS_PER_PAGE);
    if (currentPage < totalPages) { currentPage++; displayUsers(); }
};

// 7. FUNÇÕES DE INTERFACE
function showLoading(show) {
    isLoading = show;
    loadingEl.style.display = show ? 'block' : 'none';
    if (show) {
        userList.innerHTML = '';
        paginationEl.style.display = 'none';
        userDetails.innerHTML = '';
    }
}

function showError(message) {
    errorEl.textContent = message;
    errorEl.style.display = 'block';
}

function hideError() {
    errorEl.style.display = 'none';
}

// 8. INICIAR APLICAÇÃO
document.addEventListener('DOMContentLoaded', fetchUsers);