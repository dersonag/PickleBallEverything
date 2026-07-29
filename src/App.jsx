import { useState, useEffect } from 'react'

// Sample Data
const tournaments = [
  { id: 1, name: "Summer Championship", date: "2024-08-15", location: "New York", type: "doubles", skill: "intermediate", prize: "$5,000", registered: 24, maxPlayers: 32 },
  { id: 2, name: "City Open", date: "2024-08-20", location: "Los Angeles", type: "singles", skill: "advanced", prize: "$3,000", registered: 16, maxPlayers: 16 },
  { id: 3, name: "Beginner's Cup", date: "2024-08-25", location: "Chicago", type: "mixed", skill: "beginner", prize: "$1,000", registered: 12, maxPlayers: 20 },
  { id: 4, name: "Pro Circuit", date: "2024-09-01", location: "Miami", type: "doubles", skill: "advanced", prize: "$10,000", registered: 28, maxPlayers: 32 },
  { id: 5, name: "Fall Classic", date: "2024-09-10", location: "New York", type: "singles", skill: "intermediate", prize: "$2,500", registered: 18, maxPlayers: 24 },
  { id: 6, name: "Community Tournament", date: "2024-09-15", location: "Los Angeles", type: "mixed", skill: "beginner", prize: "$500", registered: 8, maxPlayers: 16 }
]

const products = [
  { id: 1, name: "Pro Carbon Paddle", price: 149.99, category: "paddles", image: "🏓", rating: 4.8 },
  { id: 2, name: "Graphite Elite Paddle", price: 129.99, category: "paddles", image: "🏓", rating: 4.6 },
  { id: 3, name: "Champion Ball Set (3-pack)", price: 12.99, category: "balls", image: "🟢", rating: 4.9 },
  { id: 4, name: "Tournament Balls (12-pack)", price: 39.99, category: "balls", image: "🟢", rating: 4.7 },
  { id: 5, name: "Performance Jersey", price: 49.99, category: "apparel", image: "👕", rating: 4.5 },
  { id: 6, name: "Pro Shorts", price: 34.99, category: "apparel", image: "🩳", rating: 4.4 },
  { id: 7, name: "Paddle Bag", price: 59.99, category: "accessories", image: "🎒", rating: 4.7 },
  { id: 8, name: "Grip Tape (3-pack)", price: 14.99, category: "accessories", image: "📼", rating: 4.3 }
]

const players = [
  { id: 1, name: "Sarah Johnson", location: "New York", skill: "4.5", winRate: 78, tournaments: 25, ranking: 1 },
  { id: 2, name: "Mike Chen", location: "Los Angeles", skill: "4.5", winRate: 75, tournaments: 30, ranking: 2 },
  { id: 3, name: "Emily Davis", location: "Chicago", skill: "4.0", winRate: 72, tournaments: 22, ranking: 3 },
  { id: 4, name: "John Smith", location: "Miami", skill: "4.0", winRate: 70, tournaments: 28, ranking: 4 },
  { id: 5, name: "Lisa Wang", location: "New York", skill: "4.0", winRate: 68, tournaments: 20, ranking: 5 },
  { id: 6, name: "David Brown", location: "Los Angeles", skill: "3.5", winRate: 65, tournaments: 18, ranking: 6 },
  { id: 7, name: "Anna Martinez", location: "Chicago", skill: "3.5", winRate: 62, tournaments: 15, ranking: 7 },
  { id: 8, name: "Tom Wilson", location: "Miami", skill: "3.5", winRate: 60, tournaments: 12, ranking: 8 }
]

const tournamentHistory = [
  { name: "Spring Championship", date: "2024-03-15", result: "Winner", score: "2-1" },
  { name: "City Open", date: "2024-04-20", result: "Finalist", score: "1-2" },
  { name: "Regional Cup", date: "2024-05-10", result: "Semi-Finalist", score: "1-2" },
  { name: "Summer Preview", date: "2024-06-05", result: "Winner", score: "2-0" },
  { name: "Pro Qualifier", date: "2024-07-01", result: "Quarter-Finalist", score: "1-2" }
]

function App() {
  const [currentSection, setCurrentSection] = useState('dashboard')
  const [cart, setCart] = useState([])
  const [signupModal, setSignupModal] = useState({ open: false, tournament: null })
  const [cartModal, setCartModal] = useState(false)
  const [checkoutModal, setCheckoutModal] = useState(false)
  const [playerModal, setPlayerModal] = useState({ open: false, player: null })
  const [tournamentDetailModal, setTournamentDetailModal] = useState({ open: false, tournament: null })
  const [notification, setNotification] = useState(null)
  const [storeFilter, setStoreFilter] = useState('all')
  
  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [users, setUsers] = useState([])
  const [authModal, setAuthModal] = useState({ open: false, type: 'login' })
  
  // Checkout form state
  const [checkoutStep, setCheckoutStep] = useState(1)
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US'
  })
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  })
  
  // Persistent data
  const [orders, setOrders] = useState([])
  const [userTournaments, setUserTournaments] = useState([])
  const [userStats, setUserStats] = useState({ matches: 48, wins: 33, losses: 15, winRate: 68.8 })

  // Load data from localStorage on mount
  useEffect(() => {
    const savedUsers = localStorage.getItem('pickleball_users')
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers))
    }
    
    const savedCurrentUser = localStorage.getItem('pickleball_current_user')
    if (savedCurrentUser) {
      setCurrentUser(JSON.parse(savedCurrentUser))
      setIsLoggedIn(true)
    }
    
    const savedOrders = localStorage.getItem('pickleball_orders')
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders))
    }
    
    const savedTournaments = localStorage.getItem('pickleball_tournaments')
    if (savedTournaments) {
      setUserTournaments(JSON.parse(savedTournaments))
    }
    
    const savedStats = localStorage.getItem('pickleball_stats')
    if (savedStats) {
      setUserStats(JSON.parse(savedStats))
    }
  }, [])

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('pickleball_users', JSON.stringify(users))
  }, [users])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('pickleball_current_user', JSON.stringify(currentUser))
    } else {
      localStorage.removeItem('pickleball_current_user')
    }
  }, [currentUser])

  useEffect(() => {
    localStorage.setItem('pickleball_orders', JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    localStorage.setItem('pickleball_tournaments', JSON.stringify(userTournaments))
  }, [userTournaments])

  useEffect(() => {
    localStorage.setItem('pickleball_stats', JSON.stringify(userStats))
    // Also save user-specific stats
    if (currentUser) {
      localStorage.setItem('pickleball_stats_' + currentUser.id, JSON.stringify(userStats))
    }
  }, [userStats, currentUser])

  const showNotification = (message) => {
    setNotification(message)
    setTimeout(() => setNotification(null), 3000)
  }

  const handleLogin = (email, password) => {
    console.log('Attempting login with:', email, 'Users in state:', users.length)
    console.log('Available users:', users.map(u => ({ email: u.email, name: u.name })))
    const user = users.find(u => u.email === email && u.password === password)
    if (user) {
      setCurrentUser(user)
      setIsLoggedIn(true)
      setAuthModal({ open: false, type: 'login' })
      showNotification('Welcome back, ' + user.name + '!')
      
      // Load user-specific stats
      const savedStats = localStorage.getItem('pickleball_stats_' + user.id)
      if (savedStats) {
        setUserStats(JSON.parse(savedStats))
      } else {
        // Initialize default stats for new users
        setUserStats({ matches: 0, wins: 0, losses: 0, winRate: 0 })
      }
    } else {
      showNotification('Invalid email or password')
      console.log('Login failed. Available users:', users.map(u => u.email))
    }
  }

  const handleRegister = (name, email, password, location, gender, skill) => {
    if (users.find(u => u.email === email)) {
      showNotification('Email already registered')
      return
    }
    
    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      location,
      gender,
      skill,
      createdAt: new Date().toISOString()
    }
    
    setUsers([...users, newUser])
    setCurrentUser(newUser)
    setIsLoggedIn(true)
    setAuthModal({ open: false, type: 'login' })
    showNotification('Account created successfully!')
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setIsLoggedIn(false)
    setCart([])
    setCurrentSection('dashboard')
    showNotification('Logged out successfully')
  }

  const addToCart = (productId) => {
    if (!isLoggedIn) {
      setAuthModal({ open: true, type: 'login' })
      showNotification('Please login to shop')
      return
    }
    
    const product = products.find(p => p.id === productId)
    setCart(prev => {
      const existing = prev.find(item => item.id === productId)
      if (existing) {
        return prev.map(item => item.id === productId ? { ...item, quantity: item.quantity + 1 } : item)
      }
      return [...prev, { ...product, quantity: 1 }]
    })
    showNotification(`${product.name} added to cart!`)
  }

  const updateQuantity = (productId, change) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQuantity = item.quantity + change
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : null
      }
      return item
    }).filter(Boolean))
  }

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId))
  }

  // Combine static players with all registered users
  const allPlayers = [...players]
  
  // Add all registered users to the players list
  users.forEach(user => {
    const userStats = JSON.parse(localStorage.getItem('pickleball_stats_' + user.id) || '{"matches":0,"wins":0,"losses":0,"winRate":0}')
    const userTournamentCount = userTournaments.filter(t => t.userId === user.id).length
    
    const userAsPlayer = {
      id: user.id,
      name: user.name,
      location: user.location,
      skill: user.skill,
      winRate: userStats.winRate || 0,
      tournaments: userTournamentCount,
      ranking: players.length + 1
    }
    
    // Only add if not already in the list (avoid duplicates)
    if (!allPlayers.find(p => p.id === user.id)) {
      allPlayers.push(userAsPlayer)
    }
  })

  const [playerSort, setPlayerSort] = useState('skill')

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const handleCheckout = () => {
    if (!isLoggedIn) {
      setAuthModal({ open: true, type: 'login' })
      showNotification('Please login to checkout')
      return
    }
    setCheckoutModal(true)
    setCheckoutStep(1)
  }

  const completeOrder = () => {
    const order = {
      id: Date.now(),
      userId: currentUser.id,
      userName: currentUser.name,
      items: [...cart],
      total: cartTotal,
      shipping: { ...shippingInfo },
      payment: { ...paymentInfo, cardNumber: '****' + paymentInfo.cardNumber.slice(-4) },
      status: 'Processing',
      createdAt: new Date().toISOString()
    }
    
    setOrders([...orders, order])
    setCart([])
    setCheckoutModal(false)
    setCheckoutStep(1)
    showNotification('Order placed successfully!')
  }

  const handleTournamentSignup = (tournament, division = null) => {
    if (!isLoggedIn) {
      setAuthModal({ open: true, type: 'login' })
      showNotification('Please login to register')
      return
    }
    
    const existing = userTournaments.find(t => t.userId === currentUser.id && t.tournamentId === tournament.id)
    if (existing) {
      showNotification('Already registered for this tournament')
      return
    }
    
    const registration = {
      id: Date.now(),
      userId: currentUser.id,
      userName: currentUser.name,
      userSkill: currentUser.skill,
      userLocation: currentUser.location,
      userGender: currentUser.gender,
      tournamentId: tournament.id,
      tournamentName: tournament.name,
      date: tournament.date,
      location: tournament.location,
      type: tournament.type,
      division: division || tournament.type,
      registeredAt: new Date().toISOString()
    }
    
    setUserTournaments([...userTournaments, registration])
    setSignupModal({ open: false, tournament: null })
    showNotification('Successfully registered for ' + tournament.name + '!')
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Notification */}
      {notification && (
        <div className="fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-pulse">
          {notification}
        </div>
      )}

      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🏓</span>
              <span className="text-2xl font-bold text-gray-800">PickleBall Pro</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <button 
                onClick={() => setCurrentSection('dashboard')}
                className={`font-medium transition ${currentSection === 'dashboard' ? 'text-purple-600 border-b-3 border-purple-600' : 'text-gray-600 hover:text-purple-600'}`}
              >
                Dashboard
              </button>
              <button 
                onClick={() => setCurrentSection('tournaments')}
                className={`font-medium transition ${currentSection === 'tournaments' ? 'text-purple-600 border-b-3 border-purple-600' : 'text-gray-600 hover:text-purple-600'}`}
              >
                Tournaments
              </button>
              <button 
                onClick={() => setCurrentSection('stats')}
                className={`font-medium transition ${currentSection === 'stats' ? 'text-purple-600 border-b-3 border-purple-600' : 'text-gray-600 hover:text-purple-600'}`}
              >
                My Stats
              </button>
              <button 
                onClick={() => setCurrentSection('store')}
                className={`font-medium transition ${currentSection === 'store' ? 'text-purple-600 border-b-3 border-purple-600' : 'text-gray-600 hover:text-purple-600'}`}
              >
                Store
              </button>
              <button 
                onClick={() => setCurrentSection('players')}
                className={`font-medium transition ${currentSection === 'players' ? 'text-purple-600 border-b-3 border-purple-600' : 'text-gray-600 hover:text-purple-600'}`}
              >
                Players
              </button>
            </div>
            {isLoggedIn ? (
              <button 
                onClick={() => setCurrentSection('profile')}
                className="flex items-center space-x-2 bg-purple-100 rounded-full px-4 py-2 hover:bg-purple-200 transition"
              >
                <span>👤</span>
                <span className="text-purple-600 font-medium">{currentUser?.name}</span>
              </button>
            ) : (
              <button 
                onClick={() => setAuthModal({ open: true, type: 'login' })}
                className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Dashboard Section */}
      {currentSection === 'dashboard' && (
        <>
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-16">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to PickleBall Pro</h1>
              <p className="text-xl opacity-90 mb-8">Track your stats, compete in tournaments, and gear up with the best equipment</p>
              <div className="flex justify-center space-x-4">
                <button 
                  onClick={() => setCurrentSection('tournaments')}
                  className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
                >
                  Find Tournaments
                </button>
                <button 
                  onClick={() => setCurrentSection('store')}
                  className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition"
                >
                  Shop Gear
                </button>
                {!isLoggedIn && (
                  <button 
                    onClick={() => setAuthModal({ open: true, type: 'login' })}
                    className="bg-purple-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-700 transition"
                  >
                    Login
                  </button>
                )}
              </div>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Your Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-md p-6 hover:-translate-y-1 transition-transform">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Tournaments Played</p>
                    <p className="text-3xl font-bold text-gray-800">12</p>
                  </div>
                  <div className="bg-purple-100 p-3 rounded-full text-2xl">🏆</div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 hover:-translate-y-1 transition-transform">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Win Rate</p>
                    <p className="text-3xl font-bold text-gray-800">68%</p>
                  </div>
                  <div className="bg-green-100 p-3 rounded-full text-2xl">📈</div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 hover:-translate-y-1 transition-transform">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Current Ranking</p>
                    <p className="text-3xl font-bold text-gray-800">#15</p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-full text-2xl">🥇</div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 hover:-translate-y-1 transition-transform">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Upcoming Matches</p>
                    <p className="text-3xl font-bold text-gray-800">3</p>
                  </div>
                  <div className="bg-orange-100 p-3 rounded-full text-2xl">📅</div>
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-800 mt-12 mb-8">Upcoming Tournaments</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {tournaments.slice(0, 3).map(t => {
                const isRegistered = userTournaments.some(reg => reg.userId === currentUser?.id && reg.tournamentId === t.id)
                return (
                  <div key={t.id} className={`bg-white rounded-xl shadow-md overflow-hidden hover:-translate-y-1 transition-transform cursor-pointer ${isRegistered ? 'border-2 border-green-500' : ''}`} onClick={() => setTournamentDetailModal({ open: true, tournament: t })}>
                    <div className="bg-gradient-to-r from-purple-600 to-purple-800 p-4 flex justify-between items-center">
                      <span className="bg-white bg-opacity-20 text-white px-3 py-1 rounded-full text-sm">{t.type}</span>
                      {isRegistered && <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm">✓ Registered</span>}
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{t.name}</h3>
                      <div className="space-y-2 text-gray-600">
                        <p className="flex items-center"><span className="mr-2">📅</span>{t.date}</p>
                        <p className="flex items-center"><span className="mr-2">📍</span>{t.location}</p>
                        <p className="flex items-center"><span className="mr-2">🏆</span>{t.prize}</p>
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleTournamentSignup(t) }}
                        disabled={isRegistered}
                        className={`mt-4 w-full py-2 rounded-lg font-medium transition ${isRegistered ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-purple-600 text-white hover:bg-purple-700'}`}
                      >
                        {isRegistered ? 'Already Registered' : 'Register Now'}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </>
      )}

      {/* Tournaments Section */}
      {currentSection === 'tournaments' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">Tournaments</h1>
          
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Skill Level</label>
                <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                  <option value="">All Levels</option>
                  <option value="beginner">Beginner (1.0-2.0)</option>
                  <option value="intermediate">Intermediate (3.0-4.0)</option>
                  <option value="advanced">Advanced (4.5+)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                  <option value="">All Locations</option>
                  <option value="new-york">New York</option>
                  <option value="los-angeles">Los Angeles</option>
                  <option value="chicago">Chicago</option>
                  <option value="miami">Miami</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                  <option value="">Any Date</option>
                  <option value="this-week">This Week</option>
                  <option value="this-month">This Month</option>
                  <option value="next-month">Next Month</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                  <option value="">All Types</option>
                  <option value="singles">Singles</option>
                  <option value="doubles">Doubles</option>
                  <option value="mixed">Mixed Doubles</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tournaments.map(t => {
              const isRegistered = userTournaments.some(reg => reg.userId === currentUser?.id && reg.tournamentId === t.id)
              return (
                <div key={t.id} className={`bg-white rounded-xl shadow-md overflow-hidden hover:-translate-y-1 transition-transform cursor-pointer ${isRegistered ? 'border-2 border-green-500' : ''}`} onClick={() => setTournamentDetailModal({ open: true, tournament: t })}>
                  <div className="bg-gradient-to-r from-purple-600 to-purple-800 p-4 flex justify-between items-center">
                    <span className="bg-white bg-opacity-20 text-white px-3 py-1 rounded-full text-sm">{t.type}</span>
                    {isRegistered && <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm">✓ Registered</span>}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{t.name}</h3>
                    <div className="space-y-2 text-gray-600">
                      <p className="flex items-center"><span className="mr-2">📅</span>{t.date}</p>
                      <p className="flex items-center"><span className="mr-2">📍</span>{t.location}</p>
                      <p className="flex items-center"><span className="mr-2">⭐</span>{t.skill}</p>
                      <p className="flex items-center"><span className="mr-2">🏆</span>{t.prize}</p>
                      <p className="flex items-center"><span className="mr-2">👥</span>{t.registered}/{t.maxPlayers} registered</p>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleTournamentSignup(t) }}
                      disabled={isRegistered}
                      className={`mt-4 w-full py-2 rounded-lg font-medium transition ${isRegistered ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-purple-600 text-white hover:bg-purple-700'}`}
                    >
                      {isRegistered ? 'Already Registered' : 'Register Now'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Stats Section */}
      {currentSection === 'stats' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">My Tournament Stats</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
              <p className="text-purple-100 text-sm">Total Matches</p>
              <p className="text-4xl font-bold">{userStats.matches}</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
              <p className="text-green-100 text-sm">Wins</p>
              <p className="text-4xl font-bold">{userStats.wins}</p>
            </div>
            <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg p-6 text-white">
              <p className="text-red-100 text-sm">Losses</p>
              <p className="text-4xl font-bold">{userStats.losses}</p>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
              <p className="text-blue-100 text-sm">Win Percentage</p>
              <p className="text-4xl font-bold">{userStats.winRate}%</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Performance Over Time</h2>
            <div className="h-64 flex items-end justify-around space-x-2">
              {[65, 70, 68, 75, 72, 78, 80, 75, 82, 85, 80, 88].map((value, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="bg-purple-500 rounded-t-lg w-8 hover:bg-purple-600 transition-colors" style={{ height: `${value * 2}px` }}></div>
                  <span className="text-xs text-gray-500 mt-2">{index + 1}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Tournament History</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 text-gray-600 font-medium">Tournament</th>
                    <th className="text-left py-3 px-4 text-gray-600 font-medium">Date</th>
                    <th className="text-left py-3 px-4 text-gray-600 font-medium">Result</th>
                    <th className="text-left py-3 px-4 text-gray-600 font-medium">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {tournamentHistory.map((h, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-800">{h.name}</td>
                      <td className="py-3 px-4 text-gray-600">{h.date}</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          h.result === 'Winner' ? 'bg-green-100 text-green-800' :
                          h.result === 'Finalist' ? 'bg-blue-100 text-blue-800' :
                          h.result === 'Semi-Finalist' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {h.result}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{h.score}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Store Section */}
      {currentSection === 'store' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">PickleBall Store</h1>
          
          <div className="flex space-x-4 mb-8 overflow-x-auto pb-2">
            {['all', 'paddles', 'balls', 'apparel', 'accessories'].map(category => (
              <button
                key={category}
                onClick={() => setStoreFilter(category)}
                className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition ${
                  storeFilter === category 
                    ? 'bg-purple-600 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-purple-600 hover:text-white'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)} Products
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.filter(p => storeFilter === 'all' || p.category === storeFilter).map(p => (
              <div key={p.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:-translate-y-1 transition-transform">
                <div className="bg-gray-100 p-8 flex items-center justify-center">
                  <span className="text-6xl">{p.image}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 mb-1">{p.name}</h3>
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400">
                      {'★'.repeat(Math.floor(p.rating))}{'☆'.repeat(5 - Math.floor(p.rating))}
                    </div>
                    <span className="text-sm text-gray-500 ml-2">({p.rating})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-purple-600">${p.price.toFixed(2)}</span>
                    <button 
                      onClick={() => addToCart(p.id)}
                      className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition flex items-center"
                    >
                      <span className="mr-1">🛒</span> Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {cartCount > 0 && (
            <div className="fixed bottom-4 right-4 bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <span className="text-2xl">🛒</span>
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                </div>
                <div>
                  <p className="font-bold text-gray-800">${cartTotal.toFixed(2)}</p>
                  <p className="text-sm text-gray-500">{cartCount} items</p>
                </div>
                <button 
                  onClick={() => setCartModal(true)}
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition"
                >
                  View Cart
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Players Section */}
      {currentSection === 'players' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">Player Profiles</h1>
          
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="flex space-x-4">
              <input 
                type="text" 
                placeholder="Search players..." 
                className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <button className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition flex items-center">
                <span className="mr-2">🔍</span> Search
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">Top Players Leaderboard</h2>
              <select 
                value={playerSort}
                onChange={(e) => setPlayerSort(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="skill">Sort by Skill</option>
                <option value="winRate">Sort by Win Rate</option>
                <option value="tournaments">Sort by Tournaments</option>
              </select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 text-gray-600 font-medium">Rank</th>
                    <th className="text-left py-3 px-4 text-gray-600 font-medium">Player</th>
                    <th className="text-left py-3 px-4 text-gray-600 font-medium">Skill Level</th>
                    <th className="text-left py-3 px-4 text-gray-600 font-medium">Win Rate</th>
                    <th className="text-left py-3 px-4 text-gray-600 font-medium">Tournaments</th>
                  </tr>
                </thead>
                <tbody>
                  {allPlayers.sort((a, b) => {
                    if (playerSort === 'skill') return parseFloat(b.skill) - parseFloat(a.skill)
                    if (playerSort === 'winRate') return b.winRate - a.winRate
                    if (playerSort === 'tournaments') return b.tournaments - a.tournaments
                    return 0
                  }).map((p, index) => (
                    <tr 
                      key={p.id} 
                      className={`border-b hover:bg-gray-50 cursor-pointer ${p.id === currentUser?.id ? 'bg-purple-50' : ''}`}
                      onClick={() => setPlayerModal({ open: true, player: p })}
                    >
                      <td className="py-3 px-4">
                        <span className={`font-bold ${index < 3 ? 'text-purple-600' : 'text-gray-800'}`}>#{index + 1}</span>
                      </td>
                      <td className="py-3 px-4 font-medium text-gray-800">
                        {p.name}
                        {p.id === currentUser?.id && <span className="ml-2 text-xs bg-purple-200 text-purple-800 px-2 py-1 rounded-full">You</span>}
                      </td>
                      <td className="py-3 px-4 text-gray-600">{p.skill}</td>
                      <td className="py-3 px-4 text-gray-600">{p.winRate}%</td>
                      <td className="py-3 px-4 text-gray-600">{p.tournaments}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <h2 className="text-xl font-bold text-gray-800 mb-4">All Players</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allPlayers.sort((a, b) => {
              if (playerSort === 'skill') return parseFloat(b.skill) - parseFloat(a.skill)
              if (playerSort === 'winRate') return b.winRate - a.winRate
              if (playerSort === 'tournaments') return b.tournaments - a.tournaments
              return 0
            }).map(p => (
              <div 
                key={p.id} 
                className={`bg-white rounded-xl shadow-md p-6 hover:-translate-y-1 transition-transform cursor-pointer ${p.id === currentUser?.id ? 'border-2 border-purple-500' : ''}`}
                onClick={() => setPlayerModal({ open: true, player: p })}
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center text-2xl">👤</div>
                  <div>
                    <h3 className="font-bold text-gray-800">{p.name}</h3>
                    <p className="text-gray-500 text-sm">{p.location}</p>
                    {p.id === currentUser?.id && <span className="text-xs bg-purple-200 text-purple-800 px-2 py-1 rounded-full">You</span>}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-purple-600 font-bold">{p.skill}</p>
                    <p className="text-xs text-gray-500">Skill</p>
                  </div>
                  <div>
                    <p className="text-green-600 font-bold">{p.winRate}%</p>
                    <p className="text-xs text-gray-500">Win Rate</p>
                  </div>
                  <div>
                    <p className="text-blue-600 font-bold">{p.tournaments}</p>
                    <p className="text-xs text-gray-500">Tournaments</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Profile Section */}
      {currentSection === 'profile' && (
        <div className="max-w-4xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">My Profile</h1>
          
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="flex items-center space-x-6 mb-6">
              <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center text-4xl">👤</div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{currentUser?.name || 'Guest'}</h2>
                <p className="text-gray-500">{currentUser?.location || 'Not logged in'}</p>
                <p className="text-purple-600 font-medium">Skill Level: {currentUser?.skill || 'N/A'}</p>
              </div>
            </div>
            
            {isLoggedIn && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      value={currentUser.name}
                      onChange={(e) => setCurrentUser({ ...currentUser, name: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input 
                      type="email" 
                      value={currentUser.email}
                      disabled
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                    <input 
                      type="text" 
                      value={currentUser.location}
                      onChange={(e) => setCurrentUser({ ...currentUser, location: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Skill Level</label>
                    <select 
                      value={currentUser.skill}
                      onChange={(e) => setCurrentUser({ ...currentUser, skill: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="1.0">1.0 - Beginner</option>
                      <option value="2.0">2.0 - Novice</option>
                      <option value="3.0">3.0 - Intermediate</option>
                      <option value="4.0">4.0 - Advanced</option>
                      <option value="5.0">5.0 - Pro</option>
                    </select>
                  </div>
                </div>
                
                <div className="flex space-x-4 mt-6">
                  <button 
                    onClick={() => showNotification('Profile saved successfully!')}
                    className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition"
                  >
                    Save Changes
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-600 transition"
                  >
                    Logout
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Order History</h2>
            {orders.filter(o => o.userId === currentUser?.id).length === 0 ? (
              <p className="text-gray-500">No orders yet</p>
            ) : (
              <div className="space-y-4">
                {orders.filter(o => o.userId === currentUser?.id).map(order => (
                  <div key={order.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-gray-800">Order #{order.id}</p>
                        <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                        order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-purple-600 font-bold">${order.total.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Registered Tournaments</h2>
            {userTournaments.filter(t => t.userId === currentUser?.id).length === 0 ? (
              <p className="text-gray-500">No tournaments registered yet</p>
            ) : (
              <div className="space-y-4">
                {userTournaments.filter(t => t.userId === currentUser?.id).map(reg => (
                  <div key={reg.id} className="flex items-center justify-between bg-gray-50 rounded-lg p-4">
                    <div>
                      <h4 className="font-bold text-gray-800">{reg.tournamentName}</h4>
                      <p className="text-sm text-gray-500">{reg.date} • {reg.location}</p>
                    </div>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Registered</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Auth Modal */}
      {authModal.open && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {authModal.type === 'login' ? 'Login' : 'Create Account'}
              </h2>
              <button onClick={() => setAuthModal({ open: false, type: 'login' })} className="text-gray-500 hover:text-gray-700 text-2xl">✕</button>
            </div>
            
            {authModal.type === 'login' ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    id="login-email"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                  <input 
                    type="password" 
                    id="login-password"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <button 
                  onClick={() => {
                    const email = document.getElementById('login-email').value
                    const password = document.getElementById('login-password').value
                    handleLogin(email, password)
                  }}
                  className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition"
                >
                  Login
                </button>
                <p className="text-center text-gray-600">
                  Don't have an account?{' '}
                  <button onClick={() => setAuthModal({ open: true, type: 'register' })} className="text-purple-600 font-medium">
                    Register
                  </button>
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    id="register-name"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    id="register-email"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                  <input 
                    type="password" 
                    id="register-password"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input 
                    type="text" 
                    id="register-location"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                  <select 
                    id="register-gender"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Skill Level</label>
                  <select 
                    id="register-skill"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="1.0">1.0 - Beginner</option>
                    <option value="2.0">2.0 - Novice</option>
                    <option value="3.0">3.0 - Intermediate</option>
                    <option value="4.0">4.0 - Advanced</option>
                    <option value="5.0">5.0 - Pro</option>
                  </select>
                </div>
                <button 
                  onClick={() => {
                    const name = document.getElementById('register-name').value
                    const email = document.getElementById('register-email').value
                    const password = document.getElementById('register-password').value
                    const location = document.getElementById('register-location').value
                    const gender = document.getElementById('register-gender').value
                    const skill = document.getElementById('register-skill').value
                    handleRegister(name, email, password, location, gender, skill)
                  }}
                  className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition"
                >
                  Create Account
                </button>
                <p className="text-center text-gray-600">
                  Already have an account?{' '}
                  <button onClick={() => setAuthModal({ open: true, type: 'login' })} className="text-purple-600 font-medium">
                    Login
                  </button>
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Signup Modal - Removed since we handle signup directly */}
      
      {/* Cart Modal */}
      {cartModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Shopping Cart</h2>
              <button onClick={() => setCartModal(false)} className="text-gray-500 hover:text-gray-700 text-2xl">✕</button>
            </div>
            {cart.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Your cart is empty</p>
            ) : (
              <>
                {cart.map(item => (
                  <div key={item.id} className="flex items-center justify-between py-4 border-b">
                    <div className="flex items-center space-x-4">
                      <span className="text-3xl">{item.image}</span>
                      <div>
                        <h4 className="font-medium text-gray-800">{item.name}</h4>
                        <p className="text-gray-500">${item.price.toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="bg-gray-200 w-8 h-8 rounded-full hover:bg-gray-300 flex items-center justify-center"
                        >
                          ➖
                        </button>
                        <span className="font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="bg-gray-200 w-8 h-8 rounded-full hover:bg-gray-300 flex items-center justify-center"
                        >
                          ➕
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
                <div className="border-t mt-6 pt-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xl font-bold text-gray-800">Total:</span>
                    <span className="text-2xl font-bold text-purple-600">${cartTotal.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={handleCheckout}
                    className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {checkoutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Checkout</h2>
              <button onClick={() => setCheckoutModal(false)} className="text-gray-500 hover:text-gray-700 text-2xl">✕</button>
            </div>
            
            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-8">
              <div className={`flex items-center ${checkoutStep >= 1 ? 'text-purple-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${checkoutStep >= 1 ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}>1</div>
                <span className="ml-2 font-medium">Shipping</span>
              </div>
              <div className="flex-1 h-1 bg-gray-200 mx-4">
                <div className={`h-full bg-purple-600 transition-all ${checkoutStep >= 2 ? 'w-full' : 'w-0'}`}></div>
              </div>
              <div className={`flex items-center ${checkoutStep >= 2 ? 'text-purple-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${checkoutStep >= 2 ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}>2</div>
                <span className="ml-2 font-medium">Payment</span>
              </div>
              <div className="flex-1 h-1 bg-gray-200 mx-4">
                <div className={`h-full bg-purple-600 transition-all ${checkoutStep >= 3 ? 'w-full' : 'w-0'}`}></div>
              </div>
              <div className={`flex items-center ${checkoutStep >= 3 ? 'text-purple-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${checkoutStep >= 3 ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}>3</div>
                <span className="ml-2 font-medium">Confirm</span>
              </div>
            </div>

            {/* Step 1: Shipping */}
            {checkoutStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Shipping Information</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    value={shippingInfo.fullName}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, fullName: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  <input 
                    type="text" 
                    value={shippingInfo.address}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                    <input 
                      type="text" 
                      value={shippingInfo.city}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                    <input 
                      type="text" 
                      value={shippingInfo.state}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
                    <input 
                      type="text" 
                      value={shippingInfo.zipCode}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, zipCode: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                    <input 
                      type="text" 
                      value={shippingInfo.country}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, country: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <button 
                  onClick={() => setCheckoutStep(2)}
                  className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {/* Step 2: Payment */}
            {checkoutStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Payment Information</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                  <input 
                    type="text" 
                    placeholder="1234 5678 9012 3456"
                    value={paymentInfo.cardNumber}
                    onChange={(e) => setPaymentInfo({ ...paymentInfo, cardNumber: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                  <input 
                    type="text" 
                    value={paymentInfo.cardName}
                    onChange={(e) => setPaymentInfo({ ...paymentInfo, cardName: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                    <input 
                      type="text" 
                      placeholder="MM/YY"
                      value={paymentInfo.expiryDate}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, expiryDate: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                    <input 
                      type="text" 
                      placeholder="123"
                      value={paymentInfo.cvv}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="flex space-x-4">
                  <button 
                    onClick={() => setCheckoutStep(1)}
                    className="flex-1 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition"
                  >
                    Back
                  </button>
                  <button 
                    onClick={() => setCheckoutStep(3)}
                    className="flex-1 bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition"
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Confirm */}
            {checkoutStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h3>
                
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 className="font-bold text-gray-800 mb-2">Items</h4>
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between py-2">
                      <span>{item.name} x{item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="border-t mt-2 pt-2 flex justify-between font-bold">
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 className="font-bold text-gray-800 mb-2">Shipping To</h4>
                  <p>{shippingInfo.fullName}</p>
                  <p>{shippingInfo.address}</p>
                  <p>{shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}</p>
                  <p>{shippingInfo.country}</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 className="font-bold text-gray-800 mb-2">Payment Method</h4>
                  <p>Card ending in {paymentInfo.cardNumber.slice(-4)}</p>
                </div>

                <div className="flex space-x-4">
                  <button 
                    onClick={() => setCheckoutStep(2)}
                    className="flex-1 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition"
                  >
                    Back
                  </button>
                  <button 
                    onClick={completeOrder}
                    className="flex-1 bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition"
                  >
                    Place Order
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Player Modal */}
      {playerModal.open && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-lg w-full mx-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Player Profile</h2>
              <button onClick={() => setPlayerModal({ open: false, player: null })} className="text-gray-500 hover:text-gray-700 text-2xl">✕</button>
            </div>
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl">👤</div>
              <h3 className="text-2xl font-bold text-gray-800">{playerModal.player?.name}</h3>
              <p className="text-gray-500">{playerModal.player?.location}</p>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-purple-50 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-purple-600">{playerModal.player?.skill}</p>
                <p className="text-sm text-gray-600">Skill Level</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-green-600">{playerModal.player?.winRate}%</p>
                <p className="text-sm text-gray-600">Win Rate</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-blue-600">{playerModal.player?.tournaments}</p>
                <p className="text-sm text-gray-600">Tournaments</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-orange-600">#{playerModal.player?.ranking}</p>
                <p className="text-sm text-gray-600">Ranking</p>
              </div>
            </div>
            <button 
              onClick={() => setPlayerModal({ open: false, player: null })}
              className="w-full bg-purple-600 text-white py-2 rounded-lg font-medium hover:bg-purple-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Tournament Detail Modal */}
      {tournamentDetailModal.open && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">{tournamentDetailModal.tournament?.name}</h2>
              <button onClick={() => setTournamentDetailModal({ open: false, tournament: null })} className="text-gray-500 hover:text-gray-700 text-2xl">✕</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Date</p>
                <p className="text-lg font-bold text-gray-800">{tournamentDetailModal.tournament?.date}</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Location</p>
                <p className="text-lg font-bold text-gray-800">{tournamentDetailModal.tournament?.location}</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Type</p>
                <p className="text-lg font-bold text-gray-800">{tournamentDetailModal.tournament?.type}</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Skill Level</p>
                <p className="text-lg font-bold text-gray-800">{tournamentDetailModal.tournament?.skill}</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Prize</p>
                <p className="text-lg font-bold text-gray-800">{tournamentDetailModal.tournament?.prize}</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Registration</p>
                <p className="text-lg font-bold text-gray-800">{tournamentDetailModal.tournament?.registered}/{tournamentDetailModal.tournament?.maxPlayers}</p>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-4">Registered Participants</h3>
            {userTournaments.filter(reg => reg.tournamentId === tournamentDetailModal.tournament?.id).length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 text-gray-600 font-medium">Player</th>
                      <th className="text-left py-3 px-4 text-gray-600 font-medium">Location</th>
                      <th className="text-left py-3 px-4 text-gray-600 font-medium">Gender</th>
                      <th className="text-left py-3 px-4 text-gray-600 font-medium">Skill Rating</th>
                      <th className="text-left py-3 px-4 text-gray-600 font-medium">Division</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userTournaments.filter(reg => reg.tournamentId === tournamentDetailModal.tournament?.id).map(reg => (
                      <tr key={reg.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium text-gray-800">{reg.userName}</td>
                        <td className="py-3 px-4 text-gray-600">{reg.userLocation}</td>
                        <td className="py-3 px-4 text-gray-600 capitalize">{reg.userGender || 'N/A'}</td>
                        <td className="py-3 px-4 text-gray-600">{reg.userSkill}</td>
                        <td className="py-3 px-4 text-gray-600">{reg.division}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No participants registered yet</p>
            )}

            <button 
              onClick={() => setTournamentDetailModal({ open: false, tournament: null })}
              className="mt-6 w-full bg-purple-600 text-white py-2 rounded-lg font-medium hover:bg-purple-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
