// Solana meme tokens with images from Jupiter/CoinGecko
const COINS = {
    BONK: { 
        name: 'Bonk', 
        color: '#f97316',
        image: 'https://arweave.net/hQiPZOsRZXGXBJd_82PhVdlM_hACsT_q6wqwf5cSY7I'
    },
    WIF: { 
        name: 'dogwifhat', 
        color: '#ec4899',
        image: 'https://img.fotofolio.xyz/?url=https%3A%2F%2Fcf-ipfs.com%2Fipfs%2FQmYdpeez387RdMw6zEEa5rMXuayi748Uc15eFuoa5yaXoU'
    },
    POPCAT: { 
        name: 'Popcat', 
        color: '#8b5cf6',
        image: 'https://bafkreidvkvuzyslw5jh5z242lgzwzhbi2kxxnpkic5wsvyno5ikvpr7reu.ipfs.nftstorage.link'
    },
    MEW: { 
        name: 'cat in a dogs world', 
        color: '#f472b6',
        image: 'https://bafkreidlwyr565dxtao2ipsze6bmzpszqzybz7sqi2zaet5fs7k53henju.ipfs.nftstorage.link'
    },
    BOME: { 
        name: 'Book of Meme', 
        color: '#22c55e',
        image: 'https://img.fotofolio.xyz/?url=https%3A%2F%2Fcf-ipfs.com%2Fipfs%2FQmNPkJts3zah7M4PS5WQq98RTfVLtDKCFqkUvpLHvuJn77'
    },
    SLERF: { 
        name: 'Slerf', 
        color: '#3b82f6',
        image: 'https://img.fotofolio.xyz/?url=https%3A%2F%2Fcf-ipfs.com%2Fipfs%2FQmNS3RNgP4jT9JVd5fVhAxMqwrUhSMHJaMp49MrKsQGUjP'
    },
    MYRO: { 
        name: 'Myro', 
        color: '#eab308',
        image: 'https://bafkreiabtnzgbfgzwj2qlaum5c3x6owlfhqydxqrkdh4dvzyhp3j7xde5y.ipfs.nftstorage.link'
    },
    WEN: { 
        name: 'Wen', 
        color: '#14b8a6',
        image: 'https://bafkreibbxhujj5cexf3wf4p7drrctyxsxvhbmwxsvvvn7xmbahh4rdqjme.ipfs.nftstorage.link'
    },
    USDC: { 
        name: 'USD Coin', 
        color: '#2563eb',
        image: 'https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v/logo.png'
    },
    SOL: { 
        name: 'Solana', 
        color: '#9945ff',
        image: 'https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png'
    },
    ANY_MEME: { 
        name: 'Any Meme Token', 
        color: '#a855f7',
        image: null
    }
};

// Sample listings data
let listings = [
    {
        id: 1,
        seller: '7xK2...9mNp',
        offerCoin: 'BONK',
        offerAmount: 500000000,
        wantCoin: 'USDC',
        wantAmount: 500,
        allowPartial: true,
        description: 'Early holder looking to diversify',
        createdAt: Date.now() - 3600000,
        expiry: '7d'
    },
    {
        id: 2,
        seller: '3fGh...2kLm',
        offerCoin: 'WIF',
        offerAmount: 25000,
        wantCoin: 'ANY_MEME',
        wantAmount: null,
        allowPartial: true,
        description: 'Will consider any solid meme project',
        createdAt: Date.now() - 7200000,
        expiry: '7d'
    },
    {
        id: 3,
        seller: '9pQr...5vWx',
        offerCoin: 'POPCAT',
        offerAmount: 100000,
        wantCoin: 'SOL',
        wantAmount: 10,
        allowPartial: false,
        description: 'All or nothing deal',
        createdAt: Date.now() - 1800000,
        expiry: '24h'
    },
    {
        id: 4,
        seller: '2aBc...7dEf',
        offerCoin: 'MEW',
        offerAmount: 75000000,
        wantCoin: 'USDC',
        wantAmount: 2000,
        allowPartial: true,
        description: '',
        createdAt: Date.now() - 14400000,
        expiry: '48h'
    },
    {
        id: 5,
        seller: '8jKl...4mNo',
        offerCoin: 'BOME',
        offerAmount: 10000000,
        wantCoin: 'WIF',
        wantAmount: 5000,
        allowPartial: true,
        description: 'Looking to swap into WIF',
        createdAt: Date.now() - 900000,
        expiry: '7d'
    },
    {
        id: 6,
        seller: '5tUv...1wXy',
        offerCoin: 'SLERF',
        offerAmount: 25000000,
        wantCoin: 'USDC',
        wantAmount: 150,
        allowPartial: true,
        description: 'Quick sale, fair price',
        createdAt: Date.now() - 5400000,
        expiry: '24h'
    }
];

// User's listings
let myListings = [];

// Wallet state
let isConnected = false;
let walletAddress = null;
let walletPublicKey = null;

// DOM Elements
const connectWalletBtn = document.getElementById('connectWallet');
const listingsGrid = document.getElementById('listingsGrid');
const tradeModal = document.getElementById('tradeModal');
const createListingForm = document.getElementById('createListingForm');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderListings();
    setupNavigation();
    setupFilters();
    setupWalletConnection();
    setupCreateForm();
    checkPhantomWallet();
});

// Check if Phantom is installed
function checkPhantomWallet() {
    const provider = window.phantom?.solana || window.solana;
    if (provider?.isPhantom) {
        console.log('Phantom wallet found');
        // Auto-connect only if user previously approved
        provider.connect({ onlyIfTrusted: true })
            .then((response) => {
                walletPublicKey = response.publicKey;
                walletAddress = formatAddress(response.publicKey.toString());
                isConnected = true;
                updateWalletUI();
            })
            .catch(() => {
                // User hasn't connected before, that's fine
            });
    }
}

// Navigation
function setupNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.view;
            switchView(view);
        });
    });
}

function switchView(viewName) {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    document.getElementById(`${viewName}-view`).classList.add('active');

    if (viewName === 'my-listings') {
        renderMyListings();
    }
}

// Wallet Connection with Phantom
function setupWalletConnection() {
    connectWalletBtn.addEventListener('click', handleWalletClick);
}

async function handleWalletClick() {
    if (isConnected) {
        await disconnectWallet();
    } else {
        await connectWallet();
    }
}

async function connectWallet() {
    try {
        // Check for Phantom - try multiple detection methods
        const provider = window.phantom?.solana || window.solana;
        
        if (!provider || !provider.isPhantom) {
            showToast('Phantom wallet not found. Please install Phantom.', 'error');
            window.open('https://phantom.app/', '_blank');
            return;
        }

        // Request connection - this triggers the Phantom popup
        const response = await provider.connect({ onlyIfTrusted: false });
        walletPublicKey = response.publicKey;
        walletAddress = formatAddress(response.publicKey.toString());
        
        isConnected = true;
        updateWalletUI();
        showToast('Wallet connected successfully', 'success');

        // Listen for disconnect
        provider.on('disconnect', () => {
            handleDisconnect();
        });

        // Listen for account change
        provider.on('accountChanged', (newPublicKey) => {
            if (newPublicKey) {
                walletPublicKey = newPublicKey;
                walletAddress = formatAddress(newPublicKey.toString());
                updateWalletUI();
                showToast('Wallet account changed', 'success');
            } else {
                handleDisconnect();
            }
        });

    } catch (err) {
        console.error('Wallet connection error:', err);
        if (err.code === 4001) {
            showToast('Connection request rejected', 'error');
        } else {
            showToast('Failed to connect wallet', 'error');
        }
    }
}

async function disconnectWallet() {
    try {
        const provider = window.phantom?.solana || window.solana;
        if (provider) {
            await provider.disconnect();
        }
        handleDisconnect();
    } catch (err) {
        console.error('Disconnect error:', err);
        handleDisconnect();
    }
}

function handleDisconnect() {
    isConnected = false;
    walletAddress = null;
    walletPublicKey = null;
    updateWalletUI();
    showToast('Wallet disconnected', 'success');
}

function updateWalletUI() {
    if (isConnected) {
        connectWalletBtn.innerHTML = `<span class="wallet-text">${walletAddress}</span>`;
        connectWalletBtn.classList.add('connected');
    } else {
        connectWalletBtn.innerHTML = `<span class="wallet-text">Connect Wallet</span>`;
        connectWalletBtn.classList.remove('connected');
    }
}

function formatAddress(address) {
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
}

// Filters
function setupFilters() {
    document.getElementById('filterCoin').addEventListener('change', renderListings);
    document.getElementById('filterAccepts').addEventListener('change', renderListings);
    document.getElementById('searchListings').addEventListener('input', renderListings);
}

function getFilteredListings() {
    const coinFilter = document.getElementById('filterCoin').value;
    const acceptsFilter = document.getElementById('filterAccepts').value;
    const searchQuery = document.getElementById('searchListings').value.toLowerCase();

    return listings.filter(listing => {
        if (coinFilter !== 'all' && listing.offerCoin !== coinFilter) {
            return false;
        }

        if (acceptsFilter === 'USDC' && listing.wantCoin !== 'USDC') {
            return false;
        }
        if (acceptsFilter === 'SOL' && listing.wantCoin !== 'SOL') {
            return false;
        }
        if (acceptsFilter === 'meme' && (listing.wantCoin === 'USDC' || listing.wantCoin === 'SOL')) {
            return false;
        }

        if (searchQuery) {
            const searchFields = [
                listing.offerCoin,
                listing.wantCoin,
                listing.seller,
                listing.description
            ].join(' ').toLowerCase();
            if (!searchFields.includes(searchQuery)) {
                return false;
            }
        }

        return true;
    });
}

// Render Listings
function renderListings() {
    const filteredListings = getFilteredListings();
    
    if (filteredListings.length === 0) {
        listingsGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <p>No listings found matching your filters</p>
            </div>
        `;
        return;
    }

    listingsGrid.innerHTML = filteredListings.map(listing => createListingCard(listing)).join('');

    document.querySelectorAll('.btn-trade').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const listingId = parseInt(btn.dataset.listingId);
            openTradeModal(listingId);
        });
    });
}

function createListingCard(listing) {
    const offerCoin = COINS[listing.offerCoin];
    const wantCoin = COINS[listing.wantCoin];
    const timeAgo = getTimeAgo(listing.createdAt);

    const coinIconHtml = offerCoin.image 
        ? `<img src="${offerCoin.image}" alt="${listing.offerCoin}" onerror="this.parentElement.innerHTML='${listing.offerCoin.slice(0,3)}'">`
        : listing.offerCoin.slice(0, 3);

    return `
        <div class="listing-card" data-listing-id="${listing.id}">
            <div class="listing-header">
                <div class="listing-coin">
                    <div class="coin-icon">${coinIconHtml}</div>
                    <div class="coin-info">
                        <h3>${listing.offerCoin}</h3>
                        <span>${formatNumber(listing.offerAmount)} tokens</span>
                    </div>
                </div>
                <span class="listing-badge ${listing.allowPartial ? 'badge-partial' : 'badge-live'}">
                    ${listing.allowPartial ? 'Partial OK' : 'Full Only'}
                </span>
            </div>
            <div class="listing-details">
                <div class="detail-row">
                    <span class="detail-label">Offering</span>
                    <span class="detail-value">
                        ${formatNumber(listing.offerAmount)} ${listing.offerCoin}
                    </span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Wants</span>
                    <span class="detail-value highlight">
                        ${listing.wantAmount ? formatNumber(listing.wantAmount) : 'Offers'} ${listing.wantCoin === 'ANY_MEME' ? 'Any Meme' : listing.wantCoin}
                    </span>
                </div>
                ${listing.description ? `
                <div class="detail-row">
                    <span class="detail-label">Note</span>
                    <span class="detail-value" style="font-weight: 400; color: var(--text-secondary);">
                        ${listing.description}
                    </span>
                </div>
                ` : ''}
            </div>
            <div class="listing-footer">
                <div class="seller-info">
                    <div class="seller-avatar"></div>
                    <span>${listing.seller} · ${timeAgo}</span>
                </div>
                <button class="btn-trade" data-listing-id="${listing.id}">Trade</button>
            </div>
        </div>
    `;
}

// Trade Modal
function openTradeModal(listingId) {
    if (!isConnected) {
        showToast('Please connect your wallet first', 'error');
        return;
    }

    const listing = listings.find(l => l.id === listingId);
    if (!listing) return;

    const offerCoin = COINS[listing.offerCoin];
    const wantCoin = COINS[listing.wantCoin];

    document.getElementById('tradeModalContent').innerHTML = `
        <div class="trade-summary">
            <div class="trade-row">
                <span>You receive</span>
                <strong>${formatNumber(listing.offerAmount)} ${listing.offerCoin}</strong>
            </div>
            <div class="trade-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 5v14M5 12l7 7 7-7"/>
                </svg>
            </div>
            <div class="trade-row">
                <span>Seller wants</span>
                <strong>${listing.wantAmount ? formatNumber(listing.wantAmount) : 'Make offer'} ${listing.wantCoin === 'ANY_MEME' ? 'Any Meme' : listing.wantCoin}</strong>
            </div>
        </div>
        
        <div class="offer-input-group">
            <label>Your offer${listing.allowPartial ? ' (partial fills accepted)' : ''}</label>
            <input type="text" id="tradeOfferAmount" placeholder="Enter amount..." value="${listing.wantAmount || ''}">
            ${listing.allowPartial ? `
            <div class="quick-amounts">
                <button class="quick-amount" onclick="setQuickAmount(25)">25%</button>
                <button class="quick-amount" onclick="setQuickAmount(50)">50%</button>
                <button class="quick-amount" onclick="setQuickAmount(75)">75%</button>
                <button class="quick-amount" onclick="setQuickAmount(100)">100%</button>
            </div>
            ` : ''}
        </div>

        <button class="btn-primary btn-large" onclick="submitTrade(${listing.id})">
            Submit Offer
        </button>
    `;

    tradeModal.classList.add('active');
}

function closeTradeModal() {
    tradeModal.classList.remove('active');
}

function setQuickAmount(percent) {
    const input = document.getElementById('tradeOfferAmount');
    const baseAmount = parseFloat(input.placeholder.replace(/[^0-9]/g, '')) || 1000;
    input.value = Math.floor(baseAmount * (percent / 100));
}

function submitTrade(listingId) {
    const amount = document.getElementById('tradeOfferAmount').value;
    if (!amount) {
        showToast('Please enter an amount', 'error');
        return;
    }

    showToast('Offer submitted. Waiting for seller approval.', 'success');
    closeTradeModal();
}

tradeModal.addEventListener('click', (e) => {
    if (e.target === tradeModal) {
        closeTradeModal();
    }
});

// Create Listing Form
function setupCreateForm() {
    createListingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (!isConnected) {
            showToast('Please connect your wallet first', 'error');
            return;
        }

        const offerCoin = document.getElementById('offerCoin').value;
        const offerAmount = parseFormattedNumber(document.getElementById('offerAmount').value);
        const wantCoin = document.getElementById('wantCoin').value;
        const wantAmount = document.getElementById('wantAmount').value ? parseFormattedNumber(document.getElementById('wantAmount').value) : null;
        const description = document.getElementById('listingDescription').value;
        const expiry = document.getElementById('listingExpiry').value;
        const allowPartial = document.getElementById('allowPartial').checked;

        if (!offerCoin || !offerAmount || !wantCoin) {
            showToast('Please fill in all required fields', 'error');
            return;
        }

        const newListing = {
            id: Date.now(),
            seller: walletAddress,
            offerCoin,
            offerAmount,
            wantCoin,
            wantAmount,
            allowPartial,
            description,
            createdAt: Date.now(),
            expiry
        };

        listings.unshift(newListing);
        myListings.push(newListing);

        updateStats();

        createListingForm.reset();
        document.getElementById('allowPartial').checked = true;

        showToast('Listing created successfully', 'success');
        switchView('marketplace');
    });
}

// My Listings
function renderMyListings() {
    const container = document.getElementById('myListingsContainer');

    if (myListings.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>You haven't created any listings yet</p>
                <button class="btn-primary" onclick="switchView('create')">Create Your First Listing</button>
            </div>
        `;
        return;
    }

    container.innerHTML = myListings.map(listing => {
        const offerCoin = COINS[listing.offerCoin];
        const wantCoin = COINS[listing.wantCoin];

        const coinIconHtml = offerCoin.image 
            ? `<img src="${offerCoin.image}" alt="${listing.offerCoin}" onerror="this.parentElement.innerHTML='${listing.offerCoin.slice(0,3)}'">`
            : listing.offerCoin.slice(0, 3);

        return `
            <div class="my-listing-card">
                <div class="my-listing-info">
                    <div class="coin-icon">${coinIconHtml}</div>
                    <div class="my-listing-details">
                        <h4>${formatNumber(listing.offerAmount)} ${listing.offerCoin}</h4>
                        <p>Wants: ${listing.wantAmount ? formatNumber(listing.wantAmount) : 'Offers'} ${listing.wantCoin === 'ANY_MEME' ? 'Any Meme' : listing.wantCoin}</p>
                    </div>
                </div>
                <div class="my-listing-actions">
                    <button class="btn-secondary" onclick="editListing(${listing.id})">Edit</button>
                    <button class="btn-danger" onclick="cancelListing(${listing.id})">Cancel</button>
                </div>
            </div>
        `;
    }).join('');
}

function editListing(id) {
    showToast('Edit functionality coming soon', 'success');
}

function cancelListing(id) {
    listings = listings.filter(l => l.id !== id);
    myListings = myListings.filter(l => l.id !== id);
    
    renderMyListings();
    renderListings();
    updateStats();
    showToast('Listing cancelled', 'success');
}

// Stats
function updateStats() {
    document.getElementById('totalListings').textContent = listings.length;
}

// Toast Notifications
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span class="toast-message">${message}</span>`;
    
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideIn 0.2s ease reverse';
        setTimeout(() => toast.remove(), 200);
    }, 3000);
}

// Utility Functions
function formatNumber(num) {
    if (num >= 1000000000) {
        return (num / 1000000000).toFixed(1) + 'B';
    }
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toLocaleString();
}

function parseFormattedNumber(str) {
    const cleaned = str.replace(/,/g, '').replace(/[^0-9.]/g, '');
    return parseFloat(cleaned) || 0;
}

function getTimeAgo(timestamp) {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return Math.floor(seconds / 60) + 'm ago';
    if (seconds < 86400) return Math.floor(seconds / 3600) + 'h ago';
    return Math.floor(seconds / 86400) + 'd ago';
}

// Make functions globally available
window.switchView = switchView;
window.closeTradeModal = closeTradeModal;
window.setQuickAmount = setQuickAmount;
window.submitTrade = submitTrade;
window.editListing = editListing;
window.cancelListing = cancelListing;
