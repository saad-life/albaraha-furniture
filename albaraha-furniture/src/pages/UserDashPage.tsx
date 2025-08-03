import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { useAuth } from '../contexts/AuthContext'

const UserDashPage = () => {
  const { t } = useLanguage()
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      navigate('/auth')
    } else {
      // Simulate fetching user orders
      setTimeout(() => {
        setOrders([
          { id: 1, date: '2023-04-15', status: 'delivered', items: ['Luxury Sofa', 'Coffee Table'], total: 1250 },
          { id: 2, date: '2023-05-22', status: 'processing', items: ['Dining Set'], total: 850 },
          { id: 3, date: '2023-06-10', status: 'pending', items: ['Bookshelf', 'Desk Chair'], total: 520 },
        ])
        setLoading(false)
      }, 1000)
    }
  }, [user, navigate])

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  if (!user) return null

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-playfair font-bold text-gray-900">
              {t('userDash.welcome')}, {user.email?.split('@')[0]}
            </h1>
            <p className="text-gray-600 mt-2">{t('userDash.memberSince')} {new Date(user.created_at || Date.now()).toLocaleDateString()}</p>
          </div>
          <button
            onClick={handleSignOut}
            className="mt-4 md:mt-0 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
          >
            {t('userDash.signOut')}
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">{t('userDash.personalInfo')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">{t('userDash.email')}</p>
              <p className="font-medium">{user.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">{t('userDash.phone')}</p>
              <p className="font-medium">{user.phone || t('userDash.notProvided')}</p>
            </div>
          </div>
          <div className="mt-4">
            <button className="text-primary-600 hover:text-primary-800 text-sm font-medium">
              {t('userDash.editProfile')}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">{t('userDash.orderHistory')}</h2>
          
          {loading ? (
            <div className="text-center py-8">
              <p>{t('userDash.loading')}</p>
            </div>
          ) : orders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-2">{t('userDash.orderId')}</th>
                    <th className="text-left py-3 px-2">{t('userDash.date')}</th>
                    <th className="text-left py-3 px-2">{t('userDash.items')}</th>
                    <th className="text-left py-3 px-2">{t('userDash.total')}</th>
                    <th className="text-left py-3 px-2">{t('userDash.status')}</th>
                    <th className="text-left py-3 px-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-2">#{order.id}</td>
                      <td className="py-3 px-2">{order.date}</td>
                      <td className="py-3 px-2">{order.items.join(', ')}</td>
                      <td className="py-3 px-2">${order.total}</td>
                      <td className="py-3 px-2">
                        <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {t(`userDash.${order.status}`)}
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <button className="text-primary-600 hover:text-primary-800 text-sm font-medium">
                          {t('userDash.viewDetails')}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8">
              <p>{t('userDash.noOrders')}</p>
              <button 
                onClick={() => navigate('/')}
                className="mt-4 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded transition-colors"
              >
                {t('userDash.startShopping')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default UserDashPage