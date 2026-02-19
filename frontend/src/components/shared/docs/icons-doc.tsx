import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { InfoIcon } from 'lucide-react';
import { useState } from 'react';
import {
    Home,
    User,
    Settings,
    Search,
    Bell,
    Mail,
    Calendar,
    MapPin,
    Heart,
    Star,
    Bookmark,
    Share2,
    Download,
    Upload,
    Edit,
    Trash2,
    Plus,
    Minus,
    X,
    Check,
    ChevronRight,
    ChevronLeft,
    ChevronUp,
    ChevronDown,
    ArrowRight,
    ArrowLeft,
    ArrowUp,
    ArrowDown,
    Menu,
    MoreVertical,
    MoreHorizontal,
    Filter,
    SlidersHorizontal,
    Lock,
    Unlock,
    LogIn,
    LogOut,
    UserPlus,
    Users,
    Building,
    Bed,
    Bath,
    Car,
    Coffee,
    Utensils,
    ShoppingCart,
    CreditCard,
    DollarSign,
    AlertCircle,
    AlertTriangle,
    CheckCircle,
    XCircle,
    Info,
    HelpCircle,
    MessageCircle,
    MessageSquare,
    Phone,
    Video,
    Image,
    File,
    FileText,
    Folder,
    FolderOpen,
    Copy,
    Clipboard,
    ExternalLink,
    Maximize,
    Minimize,
    Loader,
    Clock,
    Timer,
    Globe,
    Map,
    Navigation,
    Compass,
    Tag,
    Package,
    Gift,
    Camera,
    Volume2,
    VolumeX,
    Play,
    Pause,
    List,
    Grid,
    Sidebar,
    Columns,
    Layout,
    Wifi as WifiIcon,
} from 'lucide-react';

const iconCategories = [
    {
        name: 'Navigation',
        icons: [
            { name: 'Home', component: Home },
            { name: 'Menu', component: Menu },
            { name: 'Search', component: Search },
            { name: 'Settings', component: Settings },
            { name: 'ArrowRight', component: ArrowRight },
            { name: 'ArrowLeft', component: ArrowLeft },
            { name: 'ArrowUp', component: ArrowUp },
            { name: 'ArrowDown', component: ArrowDown },
            { name: 'ChevronRight', component: ChevronRight },
            { name: 'ChevronLeft', component: ChevronLeft },
            { name: 'ChevronUp', component: ChevronUp },
            { name: 'ChevronDown', component: ChevronDown },
        ],
    },
    {
        name: 'User & Account',
        icons: [
            { name: 'User', component: User },
            { name: 'Users', component: Users },
            { name: 'UserPlus', component: UserPlus },
            { name: 'LogIn', component: LogIn },
            { name: 'LogOut', component: LogOut },
            { name: 'Lock', component: Lock },
            { name: 'Unlock', component: Unlock },
        ],
    },
    {
        name: 'Property & Amenities',
        icons: [
            { name: 'Building', component: Building },
            { name: 'Home', component: Home },
            { name: 'Bed', component: Bed },
            { name: 'Bath', component: Bath },
            { name: 'Wifi', component: WifiIcon },
            { name: 'Car', component: Car },
            { name: 'Coffee', component: Coffee },
            { name: 'Utensils', component: Utensils },
        ],
    },
    {
        name: 'Actions',
        icons: [
            { name: 'Plus', component: Plus },
            { name: 'Minus', component: Minus },
            { name: 'Edit', component: Edit },
            { name: 'Trash2', component: Trash2 },
            { name: 'X', component: X },
            { name: 'Check', component: Check },
            { name: 'Download', component: Download },
            { name: 'Upload', component: Upload },
            { name: 'Copy', component: Copy },
            { name: 'Share2', component: Share2 },
        ],
    },
    {
        name: 'Communication',
        icons: [
            { name: 'Mail', component: Mail },
            { name: 'MessageCircle', component: MessageCircle },
            { name: 'MessageSquare', component: MessageSquare },
            { name: 'Phone', component: Phone },
            { name: 'Video', component: Video },
            { name: 'Bell', component: Bell },
        ],
    },
    {
        name: 'Status & Feedback',
        icons: [
            { name: 'CheckCircle', component: CheckCircle },
            { name: 'XCircle', component: XCircle },
            { name: 'AlertCircle', component: AlertCircle },
            { name: 'AlertTriangle', component: AlertTriangle },
            { name: 'Info', component: Info },
            { name: 'HelpCircle', component: HelpCircle },
            { name: 'Loader', component: Loader },
        ],
    },
    {
        name: 'Favorites & Bookmarks',
        icons: [
            { name: 'Heart', component: Heart },
            { name: 'Star', component: Star },
            { name: 'Bookmark', component: Bookmark },
        ],
    },
    {
        name: 'Commerce',
        icons: [
            { name: 'ShoppingCart', component: ShoppingCart },
            { name: 'CreditCard', component: CreditCard },
            { name: 'DollarSign', component: DollarSign },
            { name: 'Tag', component: Tag },
            { name: 'Package', component: Package },
            { name: 'Gift', component: Gift },
        ],
    },
    {
        name: 'Date & Time',
        icons: [
            { name: 'Calendar', component: Calendar },
            { name: 'Clock', component: Clock },
            { name: 'Timer', component: Timer },
        ],
    },
    {
        name: 'Location',
        icons: [
            { name: 'MapPin', component: MapPin },
            { name: 'Map', component: Map },
            { name: 'Globe', component: Globe },
            { name: 'Navigation', component: Navigation },
            { name: 'Compass', component: Compass },
        ],
    },
    {
        name: 'Media',
        icons: [
            { name: 'Image', component: Image },
            { name: 'Camera', component: Camera },
            { name: 'Video', component: Video },
            { name: 'Play', component: Play },
            { name: 'Pause', component: Pause },
            { name: 'Volume2', component: Volume2 },
            { name: 'VolumeX', component: VolumeX },
        ],
    },
    {
        name: 'Files & Documents',
        icons: [
            { name: 'File', component: File },
            { name: 'FileText', component: FileText },
            { name: 'Folder', component: Folder },
            { name: 'FolderOpen', component: FolderOpen },
            { name: 'Clipboard', component: Clipboard },
        ],
    },
    {
        name: 'Layout & View',
        icons: [
            { name: 'Layout', component: Layout },
            { name: 'Grid', component: Grid },
            { name: 'List', component: List },
            { name: 'Columns', component: Columns },
            { name: 'Sidebar', component: Sidebar },
            { name: 'Maximize', component: Maximize },
            { name: 'Minimize', component: Minimize },
        ],
    },
    {
        name: 'More Options',
        icons: [
            { name: 'MoreVertical', component: MoreVertical },
            { name: 'MoreHorizontal', component: MoreHorizontal },
            { name: 'Filter', component: Filter },
            { name: 'SlidersHorizontal', component: SlidersHorizontal },
        ],
    },
];

export function IconsDoc() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCategories = iconCategories
        .map((category) => ({
            ...category,
            icons: category.icons.filter((icon) =>
                icon.name.toLowerCase().includes(searchTerm.toLowerCase())
            ),
        }))
        .filter((category) => category.icons.length > 0);

    return (
        <div className="max-w-6xl space-y-8">
            <Alert>
                <InfoIcon />
                <AlertTitle>Lucide React Icons</AlertTitle>
                <AlertDescription>
                    This project uses Lucide React - a beautiful, consistent icon library with 1000+ icons.
                    All icons are tree-shakeable and fully typed.
                </AlertDescription>
            </Alert>

            <Card>
                <CardHeader>
                    <CardTitle>Installation</CardTitle>
                    <CardDescription>Already installed in this project</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="bg-muted p-4 rounded-lg">
                        <pre className="text-sm">npm install lucide-react</pre>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Usage</CardTitle>
                    <CardDescription>How to use icons in your components</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="bg-muted p-4 rounded-lg">
                        <pre className="text-sm overflow-x-auto">
                            {`import { Home, User, Settings } from 'lucide-react';

// Basic usage
<Home />

// With custom size
<Home className="size-6" />

// With custom color
<Home className="text-blue-500" />

// With multiple classes
<Home className="size-5 text-red-500" />`}
                        </pre>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2">Size Guidelines:</h3>
                        <div className="flex items-center gap-4 flex-wrap">
                            <div className="flex items-center gap-2">
                                <Home className="size-3" />
                                <code className="text-sm bg-muted px-2 py-1 rounded">size-3</code>
                            </div>
                            <div className="flex items-center gap-2">
                                <Home className="size-4" />
                                <code className="text-sm bg-muted px-2 py-1 rounded">size-4</code>
                            </div>
                            <div className="flex items-center gap-2">
                                <Home className="size-5" />
                                <code className="text-sm bg-muted px-2 py-1 rounded">size-5</code>
                            </div>
                            <div className="flex items-center gap-2">
                                <Home className="size-6" />
                                <code className="text-sm bg-muted px-2 py-1 rounded">size-6</code>
                            </div>
                            <div className="flex items-center gap-2">
                                <Home className="size-8" />
                                <code className="text-sm bg-muted px-2 py-1 rounded">size-8</code>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Icon Library</CardTitle>
                    <CardDescription>
                        Browse commonly used icons in this project
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <Input
                            type="text"
                            placeholder="Search icons..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="max-w-md"
                        />
                    </div>

                    {filteredCategories.map((category) => (
                        <div key={category.name} className="space-y-4">
                            <div className="flex items-center gap-2">
                                <h3 className="text-lg font-semibold">{category.name}</h3>
                                <Badge variant="secondary">{category.icons.length}</Badge>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                {category.icons.map((icon) => {
                                    const IconComponent = icon.component;
                                    return (
                                        <div
                                            key={icon.name}
                                            className="flex flex-col items-center gap-2 p-4 border rounded-lg hover:bg-accent/10 transition-colors cursor-pointer group"
                                            onClick={() => {
                                                navigator.clipboard.writeText(
                                                    `import { ${icon.name} } from 'lucide-react';`
                                                );
                                            }}
                                            title="Click to copy import"
                                        >
                                            <IconComponent className="size-6 group-hover:scale-110 transition-all group-hover:text-brand-secondary" />
                                            <span className="text-xs text-center text-muted-foreground group-hover:text-brand-secondary transition-colors">
                                                {icon.name}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}

                    {filteredCategories.length === 0 && (
                        <div className="text-center py-8 text-muted-foreground">
                            No icons found matching &quot;{searchTerm}&quot;
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>More Icons</CardTitle>
                    <CardDescription>
                        Explore the full Lucide icon library
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm mb-4">
                        This page shows commonly used icons in the project. For the complete library of 1000+ icons,
                        visit:
                    </p>
                    <a
                        href="https://lucide.dev/icons"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline flex items-center gap-2"
                    >
                        lucide.dev/icons
                        <ExternalLink className="size-4" />
                    </a>
                </CardContent>
            </Card>
        </div>
    );
}
