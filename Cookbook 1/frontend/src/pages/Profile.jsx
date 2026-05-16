import { useState } from 'react'
import { toast } from 'react-toastify'
import { FiUser, FiMail, FiLock, FiSave } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { userService } from '../services/recipeService'

const Profile = () => {
  const { user, logout } = useAuth()
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', bio: user?.bio || '' })
  const [passForm, setPassForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [savingProfile, setSavingProfile] = useState(false)
  const [savingPass, setSavingPass] = useState(false)
  const [activeTab, setActiveTab] = useState('profile')

  const handleProfileSave = async (e) => {
    e.preventDefault()
    setSavingProfile(true)
    try {
      await userService.updateProfile(profileForm)
      toast.success('Profile updated!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile')
    } finally {
      setSavingProfile(false)
    }
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    if (passForm.newPassword !== passForm.confirmPassword) {
      return toast.error('New passwords do not match')
    }
    if (passForm.newPassword.length < 6) {
      return toast.error('Password must be at least 6 characters')
    }
    setSavingPass(true)
    try {
      await userService.changePassword({
        currentPassword: passForm.currentPassword,
        newPassword: passForm.newPassword,
      })
      toast.success('Password changed successfully!')
      setPassForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password')
    } finally {
      setSavingPass(false)
    }
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: FiUser },
    { id: 'security', label: 'Security', icon: FiLock },
  ]

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex items-center gap-5 mb-8">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-2xl font-semibold text-accent-green font-serif">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="font-serif text-2xl font-semibold text-warm-dark">{user?.name}</h1>
          <p className="text-muted text-sm flex items-center gap-1.5 mt-0.5">
            <FiMail size={12} /> {user?.email}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-50 rounded-xl p-1 mb-6 border border-gray-100">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === id
                ? 'bg-white text-accent-green shadow-sm border border-gray-100'
                : 'text-muted hover:text-warm-dark'
            }`}
          >
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="bg-white border border-gray-100 rounded-2xl p-7">
          <h2 className="font-serif text-lg font-semibold text-warm-dark mb-5">Personal Information</h2>
          <form onSubmit={handleProfileSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-warm-dark mb-1.5">Full Name</label>
              <input
                className="input-field"
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-dark mb-1.5">Email</label>
              <input
                className="input-field bg-gray-50 cursor-not-allowed"
                value={user?.email}
                disabled
              />
              <p className="text-xs text-muted mt-1">Email cannot be changed</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-dark mb-1.5">Bio</label>
              <textarea
                className="input-field resize-none h-24"
                placeholder="Tell us about your cooking style..."
                value={profileForm.bio}
                onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                maxLength={200}
              />
              <p className="text-xs text-muted mt-1">{profileForm.bio.length}/200</p>
            </div>
            <button
              type="submit"
              disabled={savingProfile}
              className="btn-primary flex items-center gap-2 disabled:opacity-60"
            >
              <FiSave size={14} />
              {savingProfile ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      )}

      {/* Security Tab */}
      {activeTab === 'security' && (
        <div className="bg-white border border-gray-100 rounded-2xl p-7">
          <h2 className="font-serif text-lg font-semibold text-warm-dark mb-5">Change Password</h2>
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-warm-dark mb-1.5">Current Password</label>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••"
                value={passForm.currentPassword}
                onChange={(e) => setPassForm({ ...passForm, currentPassword: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-dark mb-1.5">New Password</label>
              <input
                type="password"
                className="input-field"
                placeholder="Min 6 characters"
                value={passForm.newPassword}
                onChange={(e) => setPassForm({ ...passForm, newPassword: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-dark mb-1.5">Confirm New Password</label>
              <input
                type="password"
                className="input-field"
                placeholder="Repeat new password"
                value={passForm.confirmPassword}
                onChange={(e) => setPassForm({ ...passForm, confirmPassword: e.target.value })}
                required
              />
            </div>
            <button
              type="submit"
              disabled={savingPass}
              className="btn-primary flex items-center gap-2 disabled:opacity-60"
            >
              <FiLock size={14} />
              {savingPass ? 'Changing...' : 'Change Password'}
            </button>
          </form>

          <hr className="my-6 border-gray-100" />

          <div>
            <h3 className="font-medium text-warm-dark text-sm mb-1">Danger Zone</h3>
            <p className="text-xs text-muted mb-3">This will log you out of your account</p>
            <button
              onClick={logout}
              className="text-sm text-red-500 border border-red-200 px-4 py-2 rounded-full hover:bg-red-50 transition-colors"
            >
              Sign out of account
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Profile
