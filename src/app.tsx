import { useState, useEffect } from 'react'
import './App.css'

interface WorkExperience {
  id: number
  company: string
  position: string
  duration: string
  description: string
}

interface User {
  id: number
  name: string
  email: string
  phone: string
  role: string
  avatar: string
  status: 'active' | 'inactive'
  department: string
  dateOfJoining: string
  address: string
  city: string
  country: string
  skills: string[]
  workExperience: WorkExperience[]
  education: string
  resumeUrl: string
  lifestyle: string
}

function App() {
  const [users, setUsers] = useState<User[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    avatar: '👤',
    status: 'active' as 'active' | 'inactive',
    department: '',
    dateOfJoining: '',
    address: '',
    city: '',
    country: '',
    skills: '',
    education: '',
    lifestyle: '',
    workExperience: {
      company: '',
      position: '',
      duration: '',
      description: ''
    }
  })

  useEffect(() => {
    try {
      setIsLoading(true)
      const savedUsers = localStorage.getItem('userProfiles')
      
      if (savedUsers) {
        const parsedUsers = JSON.parse(savedUsers)
        setUsers(parsedUsers)
      } else {
        const initialUsers: User[] = [
          {
            id: 1,
            name: 'Dave Richards',
            email: 'dave@example.com',
            phone: '+91 9876543210',
            role: 'Senior Developer',
            avatar: '👨‍💻',
            status: 'active',
            department: 'Engineering',
            dateOfJoining: '2023-01-15',
            address: '123 Main St',
            city: 'Mumbai',
            country: 'India',
            skills: ['React', 'TypeScript', 'Node.js'],
            workExperience: [
              {
                id: 1,
                company: 'Tech Corp',
                position: 'Senior Developer',
                duration: '2023 - Present',
                description: 'Leading frontend development'
              }
            ],
            education: 'B.Tech in Computer Science',
            resumeUrl: '',
            lifestyle: 'Remote work, Flexible hours'
          },
          {
            id: 2,
            name: 'Jane Smith',
            email: 'jane@example.com',
            phone: '+91 9876543211',
            role: 'UI/UX Designer',
            avatar: '👩‍🎨',
            status: 'active',
            department: 'Design',
            dateOfJoining: '2023-03-20',
            address: '456 Park Ave',
            city: 'Delhi',
            country: 'India',
            skills: ['Figma', 'Adobe XD', 'Sketch'],
            workExperience: [
              {
                id: 1,
                company: 'Design Studio',
                position: 'UI/UX Designer',
                duration: '2023 - Present',
                description: 'Creating user interfaces'
              }
            ],
            education: 'BFA in Graphic Design',
            resumeUrl: '',
            lifestyle: 'Office-based, Creative environment'
          }
        ]
        setUsers(initialUsers)
        localStorage.setItem('userProfiles', JSON.stringify(initialUsers))
      }
      
      setError(null)
    } catch (err) {
      setError('Failed to load user data. Please refresh the page.')
      console.error('Error loading users:', err)
    } finally {
      setTimeout(() => setIsLoading(false), 500)
    }
  }, [])

  useEffect(() => {
    if (users.length > 0 && !isLoading) {
      try {
        localStorage.setItem('userProfiles', JSON.stringify(users))
      } catch (err) {
        console.error('Error saving users:', err)
        setError('Failed to save data. Storage might be full.')
      }
    }
  }, [users, isLoading])

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.department.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleAddUser = () => {
    setEditingUser(null)
    setFormData({
      name: '',
      email: '',
      phone: '',
      role: '',
      avatar: '👤',
      status: 'active',
      department: '',
      dateOfJoining: '',
      address: '',
      city: '',
      country: '',
      skills: '',
      education: '',
      lifestyle: '',
      workExperience: {
        company: '',
        position: '',
        duration: '',
        description: ''
      }
    })
    setShowModal(true)
  }

  const handleEditUser = (user: User) => {
    setEditingUser(user)
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      avatar: user.avatar,
      status: user.status,
      department: user.department,
      dateOfJoining: user.dateOfJoining,
      address: user.address,
      city: user.city,
      country: user.country,
      skills: user.skills.join(', '),
      education: user.education,
      lifestyle: user.lifestyle,
      workExperience: user.workExperience[0] || {
        company: '',
        position: '',
        duration: '',
        description: ''
      }
    })
    setShowModal(true)
  }

  const handleViewProfile = (user: User) => {
    setSelectedUser(user)
    setShowProfileModal(true)
  }

  const handleDeleteUser = (id: number) => {
    if (confirm('Are you sure you want to delete this user?')) {
      try {
        setUsers(users.filter(user => user.id !== id))
        setError(null)
      } catch (err) {
        setError('Failed to delete user. Please try again.')
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      setIsSaving(true)
      setError(null)

      if (!formData.name || !formData.email || !formData.phone) {
        throw new Error('Please fill in all required fields')
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.email)) {
        throw new Error('Please enter a valid email address')
      }

      await new Promise(resolve => setTimeout(resolve, 500))
      
      const userData: User = {
        id: editingUser?.id || Date.now(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        avatar: formData.avatar,
        status: formData.status,
        department: formData.department,
        dateOfJoining: formData.dateOfJoining,
        address: formData.address,
        city: formData.city,
        country: formData.country,
        skills: formData.skills.split(',').map(s => s.trim()).filter(s => s),
        education: formData.education,
        lifestyle: formData.lifestyle,
        resumeUrl: editingUser?.resumeUrl || '',
        workExperience: [{
          id: 1,
          company: formData.workExperience.company,
          position: formData.workExperience.position,
          duration: formData.workExperience.duration,
          description: formData.workExperience.description
        }]
      }
      
      if (editingUser) {
        setUsers(users.map(user => user.id === editingUser.id ? userData : user))
      } else {
        setUsers([...users, userData])
      }
      
      setShowModal(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save user. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  const avatars = ['👨‍💻', '👩‍💻', '👨‍🎨', '👩‍🎨', '👨‍💼', '👩‍💼', '👨‍🔬', '👩‍🔬', '👤']

  if (isLoading) {
    return (
      <div className="app">
        <header className="header">
          <h1>User Profiles Management</h1>
          <p className="subtitle">Manage your team members efficiently</p>
        </header>
        <div className="container">
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading users...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <h1>User Profiles Management</h1>
        <p className="subtitle">Manage your team members efficiently</p>
      </header>

      <div className="container">
        {error && (
          <div className="error-banner">
            <span className="error-icon">⚠️</span>
            <span>{error}</span>
            <button className="error-close" onClick={() => setError(null)}>×</button>
          </div>
        )}

        <div className="toolbar">
          <input
            type="text"
            className="form-control search-input"
            placeholder="Search by name, email, role, or department..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="view-toggles">
            <button 
              className={`btn btn--sm ${viewMode === 'cards' ? 'btn--primary' : 'btn--outline'}`}
              onClick={() => setViewMode('cards')}
            >
              📇 Cards
            </button>
            <button 
              className={`btn btn--sm ${viewMode === 'table' ? 'btn--primary' : 'btn--outline'}`}
              onClick={() => setViewMode('table')}
            >
              📋 Table
            </button>
          </div>
          <button className="btn btn--primary" onClick={handleAddUser}>
            + Add User
          </button>
        </div>

        {viewMode === 'cards' ? (
          <div className="user-grid">
            {filteredUsers.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🔍</div>
                <p>{searchQuery ? 'No users found matching your search' : 'No users yet. Add your first user!'}</p>
              </div>
            ) : (
              filteredUsers.map(user => (
                <div key={user.id} className="card user-card">
                  <div className="card__body">
                    <div className="user-avatar">{user.avatar}</div>
                    <h3>{user.name}</h3>
                    <p className="user-email">{user.email}</p>
                    <p className="user-phone">{user.phone}</p>
                    <p className="user-role">{user.role}</p>
                    <p className="user-department">{user.department}</p>
                    <span className={`status status--${user.status === 'active' ? 'success' : 'error'}`}>
                      {user.status}
                    </span>
                    <div className="user-actions">
                      <button className="btn btn--sm btn--secondary" onClick={() => handleViewProfile(user)}>
                        View
                      </button>
                      <button className="btn btn--sm btn--secondary" onClick={() => handleEditUser(user)}>
                        Edit
                      </button>
                      <button className="btn btn--sm btn--outline" onClick={() => handleDeleteUser(user.id)}>
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Avatar</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(user => (
                  <tr key={user.id}>
                    <td><span className="table-avatar">{user.avatar}</span></td>
                    <td className="td-name">{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>{user.role}</td>
                    <td>{user.department}</td>
                    <td>
                      <span className={`status status--${user.status === 'active' ? 'success' : 'error'}`}>
                        {user.status}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button className="btn-icon" onClick={() => handleViewProfile(user)} title="View">👁️</button>
                        <button className="btn-icon" onClick={() => handleEditUser(user)} title="Edit">✏️</button>
                        <button className="btn-icon" onClick={() => handleDeleteUser(user.id)} title="Delete">🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => !isSaving && setShowModal(false)}>
          <div className="modal modal-large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingUser ? 'Edit User' : 'Add New User'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)} disabled={isSaving}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-section">
                  <h3>Basic Details</h3>
                  
                  <div className="form-group">
                    <label className="form-label">Avatar</label>
                    <div className="avatar-selector">
                      {avatars.map(avatar => (
                        <button
                          key={avatar}
                          type="button"
                          className={`avatar-option ${formData.avatar === avatar ? 'selected' : ''}`}
                          onClick={() => setFormData({ ...formData, avatar })}
                          disabled={isSaving}
                        >
                          {avatar}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        disabled={isSaving}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input
                        type="email"
                        className="form-control"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        disabled={isSaving}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Phone *</label>
                      <input
                        type="tel"
                        className="form-control"
                        placeholder="+91 9876543210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        disabled={isSaving}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Status</label>
                      <select
                        className="form-control"
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' })}
                        disabled={isSaving}
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Role *</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g., Senior Developer"
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        required
                        disabled={isSaving}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Department *</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g., Engineering"
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                        required
                        disabled={isSaving}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Date of Joining</label>
                    <input
                      type="date"
                      className="form-control"
                      value={formData.dateOfJoining}
                      onChange={(e) => setFormData({ ...formData, dateOfJoining: e.target.value })}
                      disabled={isSaving}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Address</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      disabled={isSaving}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">City</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        disabled={isSaving}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Country</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        disabled={isSaving}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h3>Work Experience</h3>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Company</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.workExperience.company}
                        onChange={(e) => setFormData({ 
                          ...formData, 
                          workExperience: { ...formData.workExperience, company: e.target.value }
                        })}
                        disabled={isSaving}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Position</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.workExperience.position}
                        onChange={(e) => setFormData({ 
                          ...formData, 
                          workExperience: { ...formData.workExperience, position: e.target.value }
                        })}
                        disabled={isSaving}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Duration</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g., 2023 - Present"
                      value={formData.workExperience.duration}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        workExperience: { ...formData.workExperience, duration: e.target.value }
                      })}
                      disabled={isSaving}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      rows={3}
                      value={formData.workExperience.description}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        workExperience: { ...formData.workExperience, description: e.target.value }
                      })}
                      disabled={isSaving}
                    />
                  </div>
                </div>

                <div className="form-section">
                  <h3>Skills & Education</h3>
                  
                  <div className="form-group">
                    <label className="form-label">Skills (comma-separated)</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g., React, TypeScript, Node.js"
                      value={formData.skills}
                      onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                      disabled={isSaving}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Education</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g., B.Tech in Computer Science"
                      value={formData.education}
                      onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                      disabled={isSaving}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Lifestyle</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g., Remote work, Flexible hours"
                      value={formData.lifestyle}
                      onChange={(e) => setFormData({ ...formData, lifestyle: e.target.value })}
                      disabled={isSaving}
                    />
                  </div>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn--outline" onClick={() => setShowModal(false)} disabled={isSaving}>
                  Cancel
                </button>
                <button type="submit" className="btn btn--primary" disabled={isSaving}>
                  {isSaving ? (
                    <>
                      <span className="btn-spinner"></span>
                      Saving...
                    </>
                  ) : (
                    editingUser ? 'Update User' : 'Add User'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showProfileModal && selectedUser && (
        <div className="modal-overlay" onClick={() => setShowProfileModal(false)}>
          <div className="modal modal-large profile-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>User Profile</h2>
              <button className="modal-close" onClick={() => setShowProfileModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="profile-header">
                <div className="profile-avatar-large">{selectedUser.avatar}</div>
                <div className="profile-info">
                  <h2>{selectedUser.name}</h2>
                  <p className="profile-contact">{selectedUser.phone}</p>
                  <p className="profile-contact">{selectedUser.email}</p>
                </div>
              </div>

              <div className="profile-section">
                <div className="section-header">
                  <h3>Basic Details</h3>
                  <button className="btn-icon" onClick={() => {
                    setShowProfileModal(false)
                    handleEditUser(selectedUser)
                  }}>✏️</button>
                </div>
                <div className="profile-grid">
                  <div className="profile-item">
                    <span className="profile-label">Role:</span>
                    <span className="profile-value">{selectedUser.role}</span>
                  </div>
                  <div className="profile-item">
                    <span className="profile-label">Department:</span>
                    <span className="profile-value">{selectedUser.department}</span>
                  </div>
                  <div className="profile-item">
                    <span className="profile-label">Date of Joining:</span>
                    <span className="profile-value">{selectedUser.dateOfJoining || 'N/A'}</span>
                  </div>
                  <div className="profile-item">
                    <span className="profile-label">Status:</span>
                    <span className={`status status--${selectedUser.status === 'active' ? 'success' : 'error'}`}>
                      {selectedUser.status}
                    </span>
                  </div>
                  <div className="profile-item">
                    <span className="profile-label">Address:</span>
                    <span className="profile-value">{selectedUser.address || 'N/A'}</span>
                  </div>
                  <div className="profile-item">
                    <span className="profile-label">City:</span>
                    <span className="profile-value">{selectedUser.city || 'N/A'}</span>
                  </div>
                  <div className="profile-item">
                    <span className="profile-label">Country:</span>
                    <span className="profile-value">{selectedUser.country || 'N/A'}</span>
                  </div>
                </div>
              </div>

              {selectedUser.workExperience.length > 0 && selectedUser.workExperience[0].company && (
                <div className="profile-section">
                  <div className="section-header">
                    <h3>Work Experience</h3>
                  </div>
                  {selectedUser.workExperience.map(exp => (
                    <div key={exp.id} className="experience-item">
                      <h4>{exp.position} at {exp.company}</h4>
                      <p className="experience-duration">{exp.duration}</p>
                      <p className="experience-description">{exp.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {selectedUser.skills.length > 0 && (
                <div className="profile-section">
                  <div className="section-header">
                    <h3>Skills & Expertise</h3>
                  </div>
                  <div className="skills-container">
                    {selectedUser.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              )}

              {selectedUser.education && (
                <div className="profile-section">
                  <div className="section-header">
                    <h3>Education</h3>
                  </div>
                  <p>{selectedUser.education}</p>
                </div>
              )}

              {selectedUser.lifestyle && (
                <div className="profile-section">
                  <div className="section-header">
                    <h3>Lifestyle</h3>
                  </div>
                  <p>{selectedUser.lifestyle}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
