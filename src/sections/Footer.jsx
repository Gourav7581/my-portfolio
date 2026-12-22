import {ArrowUp} from 'lucide-react';
import {Brand} from '../components/Navbar';

export function Footer() {
  return <footer className="wrap"><Brand/><small>© {new Date().getFullYear()} Gourav Rathi</small>
    <a href="#home">Back to top <ArrowUp size={16}/></a>
  </footer>;
}
