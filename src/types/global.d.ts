// Temporary type declarations to suppress IDE errors before npm install
// All types are set to 'any' to prevent type checking errors

declare module 'next' {
  const mod: any
  export default mod
  export var Metadata: any
}

declare module 'next/link' {
  const Link: any
  export default Link
}

declare module 'next/navigation' {
  export function useRouter(): any
  export function usePathname(): any
  export function useSearchParams(): any
}

declare module 'react' {
  export var useState: any
  export var useEffect: any
  export var useCallback: any
  export var useMemo: any
  export var useRef: any
  export var Fragment: any
  export var createElement: any
}

declare module 'react/jsx-runtime' {
  export var jsx: any
  export var jsxs: any
  export var Fragment: any
}

declare module 'framer-motion' {
  export var motion: any
  export var AnimatePresence: any
}

declare module 'lucide-react' {
  export var Menu: any
  export var X: any
  export var ChevronDown: any
  export var Calendar: any
  export var Clock: any
  export var Users: any
  export var User: any
  export var Mail: any
  export var Phone: any
  export var FileText: any
  export var CheckCircle: any
  export var ArrowRight: any
  export var Star: any
  export var Utensils: any
  export var MapPin: any
  export var Facebook: any
  export var Instagram: any
  export var Twitter: any
}

declare module '@prisma/client' {
  export class PrismaClient {
    $connect(): Promise<void>
    $disconnect(): Promise<void>
  }
}

declare module 'bcrypt' {
  export function hash(data: string, salt: string | number): Promise<string>
  export function compare(data: string, encrypted: string): Promise<boolean>
}

declare module 'jsonwebtoken' {
  export function sign(payload: any, secret: string, options?: any): string
  export function verify(token: string, secret: string): any
}

declare module 'clsx' {
  export function clsx(...inputs: any[]): string
}

declare module 'tailwind-merge' {
  export function twMerge(...inputs: string[]): string
}

declare module 'next-auth' {
  export function getServerSession(options?: any): Promise<any>
}

declare module 'react-hook-form' {
  export function useForm(options?: any): any
}

declare module 'zod' {
  export function z(schema: any): any
}

declare module 'react-intersection-observer' {
  export function useInView(options?: any): [any, any]
}