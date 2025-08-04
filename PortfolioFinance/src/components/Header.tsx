import { Search, User, Menu, Settings, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react'

interface HeaderProps {
  onMenuToggle: () => void
  onSearch?: (query: string) => void
  onUserClick?: () => void
}

export function Header({ onMenuToggle, onSearch, onUserClick }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value
    setSearchQuery(query)
    onSearch?.(query)
  }
  return (
    <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/50">
      <div className="flex h-16 items-center px-4 gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuToggle}
          className="md:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>
        
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600" />
          <span className="font-bold text-xl">CryptoFolio</span>
        </div>

        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search coins..."
              className="pl-10"
              value={searchQuery}
              onChange={handleSearch}
            />
          </div>
        </div>

        <div className="relative">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setShowUserMenu(!showUserMenu)}
          >
            <User className="h-5 w-5" />
          </Button>
          
          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-card border rounded-md shadow-lg z-50">
              <div className="py-1">
                <button 
                  className="flex items-center gap-2 w-full px-4 py-2 text-sm hover:bg-accent"
                  onClick={() => {
                    onUserClick?.()
                    setShowUserMenu(false)
                  }}
                >
                  <Settings className="h-4 w-4" />
                  Settings
                </button>
                <button 
                  className="flex items-center gap-2 w-full px-4 py-2 text-sm hover:bg-accent text-red-600"
                  onClick={() => {
                    alert('Logged out!')
                    setShowUserMenu(false)
                  }}
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {showUserMenu && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowUserMenu(false)}
        />
      )}
    </header>
  )
}