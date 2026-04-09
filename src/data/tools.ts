import { 
  Youtube, 
  Instagram,
  Type, 
  Image as ImageIcon, 
  Code, 
  Search, 
  Hash, 
  FileJson, 
  CaseSensitive, 
  Scissors, 
  Download, 
  Tag, 
  Info, 
  Link as LinkIcon,
  RefreshCw,
  Eye,
  FileText,
  Binary,
  Lock,
  Palette,
  QrCode,
  FileCode,
  Globe,
  Zap,
  Layout,
  Layers,
  Maximize,
  Settings,
  Terminal,
  Database,
  ShieldCheck,
  Languages,
  Clock,
  Calculator,
  Key,
  Globe2,
  Shield,
  Activity,
  SearchCode,
  FileSearch,
  FileSignature,
  Table,
  Braces,
  FileWarning,
  ImagePlus,
  Minimize2,
  Timer,
  AlarmClock,
  Watch,
  History,
  CheckCircle2,
  AlertCircle,
  Smartphone,
  Cpu,
  HardDrive,
  Network,
  Cloud,
  Mail,
  MessageSquare,
  Share2,
  ExternalLink,
  MousePointer2,
  Keyboard,
  Monitor,
  Smartphone as Mobile,
  Tablet,
  Laptop,
  Tv,
  Speaker,
  Mic,
  Camera,
  Video,
  Music,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Wifi,
  Bluetooth,
  Battery,
  BatteryCharging,
  Sun,
  Moon,
  CloudRain,
  Wind,
  Thermometer,
  Compass,
  Map,
  Navigation,
  Flag,
  Heart,
  Star,
  Bookmark,
  Trash2,
  Edit3,
  Save,
  Copy,
  Clipboard,
  Check,
  X,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  ChevronRight,
  ChevronLeft,
  ChevronUp,
  ChevronDown,
  MoreHorizontal,
  MoreVertical,
  Filter,
  SortAsc,
  SortDesc,
  List,
  Grid,
  Menu,
  User,
  Users,
  UserPlus,
  UserMinus,
  LogIn,
  LogOut,
  Bell,
  Calendar,
  CreditCard,
  ShoppingCart,
  ShoppingBag,
  Gift,
  Award,
  Trophy,
  Medal,
  Target,
  Rocket,
  Plane,
  Car,
  Bike,
  Truck,
  Ship,
  MapPin,
  Phone,
  Eraser
} from 'lucide-react';

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: 'youtube' | 'text' | 'image' | 'developer' | 'seo' | 'security' | 'utility';
  icon: any;
  path: string;
}

export const tools: Tool[] = [
  // YouTube Tools
  {
    id: 'yt-thumbnail',
    name: 'YouTube Thumbnail Downloader',
    description: 'Download high-quality thumbnails from any YouTube video.',
    category: 'youtube',
    icon: ImageIcon,
    path: '/youtube/thumbnail'
  },
  {
    id: 'yt-tags',
    name: 'YouTube Tag Generator',
    description: 'Generate SEO-friendly tags for your YouTube videos using AI.',
    category: 'youtube',
    icon: Tag,
    path: '/youtube/tags'
  },
  {
    id: 'yt-title-gen',
    name: 'YouTube Title Generator',
    description: 'Generate viral titles for your YouTube videos using AI.',
    category: 'youtube',
    icon: Type,
    path: '/youtube/title-generator'
  },
  {
    id: 'yt-channel-id',
    name: 'YouTube Channel ID Finder',
    description: 'Find the unique ID of any YouTube channel.',
    category: 'youtube',
    icon: Search,
    path: '/youtube/channel-id'
  },
  {
    id: 'yt-description',
    name: 'YouTube Description Generator',
    description: 'Create professional video descriptions with AI.',
    category: 'youtube',
    icon: FileText,
    path: '/youtube/description'
  },
  {
    id: 'yt-video-downloader',
    name: 'YouTube Video Downloader',
    description: 'Download YouTube videos in various formats and resolutions.',
    category: 'youtube',
    icon: Youtube,
    path: '/youtube/video-downloader'
  },
  {
    id: 'yt-shorts-downloader',
    name: 'YouTube Shorts Downloader',
    description: 'Download YouTube Shorts videos in high quality.',
    category: 'youtube',
    icon: Youtube,
    path: '/youtube/shorts-downloader'
  },
  {
    id: 'ig-video-downloader',
    name: 'Instagram Video Downloader',
    description: 'Download Instagram videos, reels, and IGTV easily.',
    category: 'image',
    icon: Instagram,
    path: '/instagram/video-downloader'
  },
  
  // Text Tools
  {
    id: 'text-case',
    name: 'Case Converter',
    description: 'Convert text to UPPERCASE, lowercase, camelCase, etc.',
    category: 'text',
    icon: CaseSensitive,
    path: '/text/case-converter'
  },
  {
    id: 'text-counter',
    name: 'Word Counter',
    description: 'Count words, characters, and reading time of your text.',
    category: 'text',
    icon: Hash,
    path: '/text/word-counter'
  },
  {
    id: 'text-cleaner',
    name: 'Text Cleaner',
    description: 'Remove duplicate lines, extra spaces, and empty lines.',
    category: 'text',
    icon: Scissors,
    path: '/text/cleaner'
  },
  {
    id: 'text-lorem',
    name: 'Lorem Ipsum Generator',
    description: 'Generate placeholder text for your designs.',
    category: 'text',
    icon: Layout,
    path: '/text/lorem-ipsum'
  },
  {
    id: 'text-remover',
    name: 'Line Break Remover',
    description: 'Remove unwanted line breaks from your text.',
    category: 'text',
    icon: Eraser,
    path: '/text/line-break-remover'
  },
  {
    id: 'text-tts',
    name: 'Text to Speech',
    description: 'Convert your text into spoken words using browser voices.',
    category: 'text',
    icon: Languages,
    path: '/text/text-to-speech'
  },
  {
    id: 'text-diff',
    name: 'Text Diff Checker',
    description: 'Compare two texts and find the differences.',
    category: 'text',
    icon: FileSignature,
    path: '/text/diff-checker'
  },
  
  // Developer Tools
  {
    id: 'dev-json',
    name: 'JSON Formatter',
    description: 'Prettify, minify, and validate your JSON data.',
    category: 'developer',
    icon: FileJson,
    path: '/developer/json-formatter'
  },
  {
    id: 'dev-url',
    name: 'URL Encoder/Decoder',
    description: 'Encode or decode URLs safely for web use.',
    category: 'developer',
    icon: LinkIcon,
    path: '/developer/url-encoder'
  },
  {
    id: 'dev-base64',
    name: 'Base64 Converter',
    description: 'Convert text or files to Base64 and vice versa.',
    category: 'developer',
    icon: Binary,
    path: '/developer/base64'
  },
  {
    id: 'dev-hash',
    name: 'MD5/SHA Generator',
    description: 'Generate cryptographic hashes for your data.',
    category: 'developer',
    icon: RefreshCw,
    path: '/developer/hash-generator'
  },
  {
    id: 'dev-html',
    name: 'HTML Formatter',
    description: 'Clean and format your HTML code.',
    category: 'developer',
    icon: Code,
    path: '/developer/html-formatter'
  },
  {
    id: 'dev-css',
    name: 'CSS Formatter',
    description: 'Prettify and organize your CSS stylesheets.',
    category: 'developer',
    icon: Palette,
    path: '/developer/css-formatter'
  },
  {
    id: 'dev-sql',
    name: 'SQL Formatter',
    description: 'Format and beautify your SQL queries.',
    category: 'developer',
    icon: Database,
    path: '/developer/sql-formatter'
  },
  {
    id: 'dev-yaml',
    name: 'YAML to JSON',
    description: 'Convert YAML data to JSON format easily.',
    category: 'developer',
    icon: FileCode,
    path: '/developer/yaml-to-json'
  },
  {
    id: 'dev-regex',
    name: 'Regex Tester',
    description: 'Test and debug your regular expressions.',
    category: 'developer',
    icon: SearchCode,
    path: '/developer/regex-tester'
  },
  
  // Image Tools
  {
    id: 'img-resizer',
    name: 'Image Resizer',
    description: 'Resize images to custom dimensions online.',
    category: 'image',
    icon: Maximize,
    path: '/image/resizer'
  },
  {
    id: 'img-qr',
    name: 'QR Code Generator',
    description: 'Create custom QR codes for links and text.',
    category: 'image',
    icon: QrCode,
    path: '/image/qr-generator'
  },
  {
    id: 'img-qr-scanner',
    name: 'QR Code Scanner',
    description: 'Scan QR codes using your camera or an image file.',
    category: 'image',
    icon: Search,
    path: '/image/qr-scanner'
  },
  {
    id: 'img-color',
    name: 'Color Picker',
    description: 'Pick colors from an image or use the color wheel.',
    category: 'image',
    icon: Palette,
    path: '/image/color-picker'
  },
  {
    id: 'img-webp',
    name: 'Image to WebP',
    description: 'Convert any image format to WebP for web optimization.',
    category: 'image',
    icon: ImagePlus,
    path: '/image/to-webp'
  },
  {
    id: 'img-compress',
    name: 'Image Compressor',
    description: 'Reduce image file size without losing quality.',
    category: 'image',
    icon: Minimize2,
    path: '/image/compressor'
  },

  // Security Tools
  {
    id: 'sec-pass',
    name: 'Password Generator',
    description: 'Create strong, secure passwords instantly.',
    category: 'security',
    icon: Lock,
    path: '/security/password-generator'
  },
  {
    id: 'sec-strength',
    name: 'Password Strength Meter',
    description: 'Check how secure your password really is.',
    category: 'security',
    icon: ShieldCheck,
    path: '/security/password-strength'
  },
  {
    id: 'sec-ssl',
    name: 'SSL Checker',
    description: 'Verify SSL certificate status of any website.',
    category: 'security',
    icon: Shield,
    path: '/security/ssl-checker'
  },
  {
    id: 'sec-ip',
    name: 'IP Lookup',
    description: 'Find location and details of any IP address.',
    category: 'security',
    icon: Globe2,
    path: '/security/ip-lookup'
  },
  {
    id: 'sec-whois',
    name: 'WHOIS Lookup',
    description: 'Find domain registration and ownership info.',
    category: 'security',
    icon: Info,
    path: '/security/whois-lookup'
  },
  
  // SEO Tools
  {
    id: 'seo-keywords',
    name: 'Keyword Research',
    description: 'Find trending keywords for your content.',
    category: 'seo',
    icon: Search,
    path: '/seo/keywords'
  },
  {
    id: 'seo-sitemap',
    name: 'Sitemap Generator',
    description: 'Generate XML sitemaps for your website.',
    category: 'seo',
    icon: Layers,
    path: '/seo/sitemap-generator'
  },
  {
    id: 'seo-robots',
    name: 'Robots.txt Generator',
    description: 'Create robots.txt files for search engines.',
    category: 'seo',
    icon: FileWarning,
    path: '/seo/robots-generator'
  },
  {
    id: 'seo-meta',
    name: 'Meta Tag Generator',
    description: 'Create SEO meta tags for your web pages.',
    category: 'seo',
    icon: Code,
    path: '/seo/meta-tags'
  },
  {
    id: 'seo-backlink',
    name: 'Backlink Checker',
    description: 'Analyze backlinks pointing to your site.',
    category: 'seo',
    icon: LinkIcon,
    path: '/seo/backlink-checker'
  },
  
  // Utility Tools
  {
    id: 'util-unit',
    name: 'Unit Converter',
    description: 'Convert between length, weight, and temperature.',
    category: 'utility',
    icon: Calculator,
    path: '/utility/unit-converter'
  },
  {
    id: 'util-age',
    name: 'Age Calculator',
    description: 'Calculate your exact age in years, months, and days.',
    category: 'utility',
    icon: Clock,
    path: '/utility/age-calculator'
  },
  {
    id: 'util-percent',
    name: 'Percentage Calculator',
    description: 'Solve common percentage problems easily.',
    category: 'utility',
    icon: Calculator,
    path: '/utility/percentage-calculator'
  },
  {
    id: 'util-binary',
    name: 'Binary Converter',
    description: 'Convert text to binary and binary to text.',
    category: 'utility',
    icon: Binary,
    path: '/utility/binary-converter'
  },
  {
    id: 'util-widgets',
    name: 'Mobile Widgets',
    description: 'Add tools to your mobile home screen for quick access.',
    category: 'utility',
    icon: Layout,
    path: '/mobile-widgets'
  },
  {
    id: 'util-stopwatch',
    name: 'Stopwatch',
    description: 'Simple and accurate online stopwatch.',
    category: 'utility',
    icon: Timer,
    path: '/utility/stopwatch'
  },
  {
    id: 'util-timer',
    name: 'Countdown Timer',
    description: 'Set a countdown timer for your tasks.',
    category: 'utility',
    icon: AlarmClock,
    path: '/utility/timer'
  },
  {
    id: 'util-worldclock',
    name: 'World Clock',
    description: 'Check current time in cities around the world.',
    category: 'utility',
    icon: Globe,
    path: '/utility/world-clock'
  },
  {
    id: 'util-bmi',
    name: 'BMI Calculator',
    description: 'Calculate your Body Mass Index easily.',
    category: 'utility',
    icon: Activity,
    path: '/utility/bmi-calculator'
  },
  {
    id: 'util-loan',
    name: 'Loan Calculator',
    description: 'Calculate monthly payments for your loans.',
    category: 'utility',
    icon: CreditCard,
    path: '/utility/loan-calculator'
  },
  {
    id: 'util-currency',
    name: 'Currency Converter',
    description: 'Real-time currency exchange rate converter.',
    category: 'utility',
    icon: RefreshCw,
    path: '/utility/currency-converter'
  },
  {
    id: 'util-notes',
    name: 'Quick Notes',
    description: 'Simple browser-based notepad for quick thoughts.',
    category: 'utility',
    icon: Edit3,
    path: '/utility/notes'
  },
  {
    id: 'dev-jwt',
    name: 'JWT Decoder',
    description: 'Decode and inspect JSON Web Tokens (JWT) instantly.',
    category: 'developer',
    icon: ShieldCheck,
    path: '/developer/jwt-decoder'
  },
  {
    id: 'dev-cron',
    name: 'Cron Generator',
    description: 'Easily create cron schedule expressions.',
    category: 'developer',
    icon: Clock,
    path: '/developer/cron-generator'
  },
  {
    id: 'dev-markdown',
    name: 'Markdown Preview',
    description: 'Render and preview your Markdown code.',
    category: 'developer',
    icon: FileText,
    path: '/developer/markdown-preview'
  },
  {
    id: 'dev-xml',
    name: 'XML Formatter',
    description: 'Prettify and format your XML data.',
    category: 'developer',
    icon: FileCode,
    path: '/developer/xml-formatter'
  },
  {
    id: 'dev-uuid',
    name: 'UUID Generator',
    description: 'Generate random Version 4 UUIDs.',
    category: 'developer',
    icon: Zap,
    path: '/developer/uuid-generator'
  },
  {
    id: 'dev-http',
    name: 'HTTP Status Codes',
    description: 'Reference for all HTTP response status codes.',
    category: 'developer',
    icon: Info,
    path: '/developer/http-status'
  },
  {
    id: 'dev-mime',
    name: 'MIME Types',
    description: 'Search and find common MIME types.',
    category: 'developer',
    icon: FileSearch,
    path: '/developer/mime-types'
  },
  {
    id: 'dev-color-conv',
    name: 'Color Converter',
    description: 'Convert between HEX, RGB, HSL, and CMYK.',
    category: 'developer',
    icon: Palette,
    path: '/developer/color-converter'
  },
  {
    id: 'dev-ascii',
    name: 'ASCII Art Generator',
    description: 'Convert text into cool ASCII art banners.',
    category: 'developer',
    icon: Type,
    path: '/developer/ascii-art'
  },
  {
    id: 'dev-docker',
    name: 'Docker Run to Compose',
    description: 'Convert docker run commands to docker-compose.yml.',
    category: 'developer',
    icon: Layers,
    path: '/developer/docker-converter'
  },
  {
    id: 'dev-site-editor',
    name: 'Site Editor',
    description: 'Web-based code editor with live preview and file management.',
    category: 'developer',
    icon: Monitor,
    path: '/developer/site-editor'
  }
];
