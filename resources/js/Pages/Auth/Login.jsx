import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Log in" />

            {status && (
                <div className="mb-4 text-sm font-medium text-green-600">
                    {status}
                </div>
            )}

            <form onSubmit={submit}>
                <div>
                    <InputLabel htmlFor="email" value="Email" />

                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-1 block w-full"
                        autoComplete="username"
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                    />

                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="password" value="Password" />

                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-1 block w-full"
                        autoComplete="current-password"
                        onChange={(e) => setData('password', e.target.value)}
                    />

                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="mt-4 block">
                    <label className="flex items-center">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) =>
                                setData('remember', e.target.checked)
                            }
                        />
                        <span className="ms-2 text-sm text-gray-600">
                            Remember me
                        </span>
                    </label>
                </div>

                <div className="mt-4 flex items-center justify-end">
                    {canResetPassword && (
                        <Link
                            href={route('password.request')}
                            className="rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                        >
                            Forgot your password?
                        </Link>
                    )}

                    <PrimaryButton className="ms-4" disabled={processing}>
                        Log in
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}





// Nextpart
// import React from 'react';


// const Checkbox = ({ name, checked, onChange }) => (
//     <input
//         type="checkbox"
//         name={name}
//         checked={checked}
//         onChange={onChange}
//         className="rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
//     />
// );

// const InputError = ({ message, className }) => (
//     message ? <p className={`text-sm text-red-600 ${className}`}>{message}</p> : null
// );

// const InputLabel = ({ htmlFor, value }) => (
//     <label htmlFor={htmlFor} className="block text-sm font-medium text-white/90">
//         {value}
//     </label>
// );

// const PrimaryButton = ({ children, className, disabled, onClick }) => (
//     <button
//         onClick={onClick}
//         disabled={disabled}
//         className={`inline-flex items-center justify-center px-6 py-3 bg-white/20 backdrop-blur-sm hover:bg-white/30 border border-white/30 text-white shadow-lg rounded-md font-semibold text-xs uppercase tracking-widest transition ease-in-out duration-150 ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
//     >
//         {children}
//     </button>
// );

// const TextInput = ({ type, name, value, className, autoComplete, isFocused, onChange, id }) => {
//     const inputRef = React.useRef(null);
    
//     React.useEffect(() => {
//         if (isFocused && inputRef.current) {
//             inputRef.current.focus();
//         }
//     }, [isFocused]);

//     return (
//         <input
//             ref={inputRef}
//             id={id}
//             type={type}
//             name={name}
//             value={value}
//             autoComplete={autoComplete}
//             onChange={onChange}
//             className={`border focus:outline-none focus:ring-2 rounded-md shadow-sm w-full px-4 py-2.5 ${className}`}
//         />
//     );
// };

// const Link = ({ href, children, className }) => (
//     <a href={href} className={className}>{children}</a>
// );

// export default function Login() {
//     const [data, setData] = React.useState({
//         email: '',
//         password: '',
//         remember: false,
//     });
//     const [processing, setProcessing] = React.useState(false);
//     const [errors, setErrors] = React.useState({});
//     const [status, setStatus] = React.useState('');

//     const canResetPassword = true;

//     const submit = () => {
//         setProcessing(true);
        
//         // Simulate form submission
//         setTimeout(() => {
//             setProcessing(false);
//             setStatus('Login successful!');
//         }, 1000);
//     };

//     const handleKeyPress = (e) => {
//         if (e.key === 'Enter') {
//             submit();
//         }
//     };

//     return (
//         <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
//             {/* Animated background elements */}
//             <div className="absolute inset-0 overflow-hidden pointer-events-none">
//                 <div className="absolute -top-40 -right-40 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl animate-pulse"></div>
//                 <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
//                 <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
//             </div>

//             {/* Glass container */}
//             <div className="w-full max-w-md relative z-10">
//                 <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-6 sm:p-10">
//                     {/* Logo/Title */}
//                     <div className="text-center mb-8">
//                         <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Welcome Back</h1>
//                         <p className="text-white/70 text-sm">Sign in to continue to your dashboard</p>
//                     </div>

//                     {status && (
//                         <div className="mb-6 text-sm font-medium text-green-300 bg-green-500/20 backdrop-blur-sm border border-green-300/30 rounded-lg p-3">
//                             {status}
//                         </div>
//                     )}

//                     <div className="space-y-6" onKeyPress={handleKeyPress}>
//                         <div>
//                             <InputLabel htmlFor="email" value="Email" />
//                             <TextInput
//                                 id="email"
//                                 type="email"
//                                 name="email"
//                                 value={data.email}
//                                 className="mt-2 block w-full bg-white/20 backdrop-blur-sm border-white/30 text-white placeholder-white/50 focus:border-white/50 focus:ring-white/50"
//                                 autoComplete="username"
//                                 isFocused={true}
//                                 onChange={(e) => setData({ ...data, email: e.target.value })}
//                             />
//                             <InputError message={errors.email} className="mt-2" />
//                         </div>

//                         <div>
//                             <InputLabel htmlFor="password" value="Password" />
//                             <TextInput
//                                 id="password"
//                                 type="password"
//                                 name="password"
//                                 value={data.password}
//                                 className="mt-2 block w-full bg-white/20 backdrop-blur-sm border-white/30 text-white placeholder-white/50 focus:border-white/50 focus:ring-white/50"
//                                 autoComplete="current-password"
//                                 onChange={(e) => setData({ ...data, password: e.target.value })}
//                             />
//                             <InputError message={errors.password} className="mt-2" />
//                         </div>

//                         <div className="flex items-center">
//                             <label className="flex items-center cursor-pointer">
//                                 <Checkbox
//                                     name="remember"
//                                     checked={data.remember}
//                                     onChange={(e) => setData({ ...data, remember: e.target.checked })}
//                                 />
//                                 <span className="ms-2 text-sm text-white/90">
//                                     Remember me
//                                 </span>
//                             </label>
//                         </div>

//                         <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
//                             {canResetPassword && (
//                                 <Link
//                                     href="#"
//                                     className="text-sm text-white/90 hover:text-white underline transition-colors duration-200 order-2 sm:order-1"
//                                 >
//                                     Forgot your password?
//                                 </Link>
//                             )}

//                             <PrimaryButton 
//                                 className="w-full sm:w-auto order-1 sm:order-2" 
//                                 disabled={processing}
//                                 onClick={submit}
//                             >
//                                 {processing ? 'Logging in...' : 'Log in'}
//                             </PrimaryButton>
//                         </div>
//                     </div>

//                     {/* Additional links */}
//                     <div className="mt-8 pt-6 border-t border-white/20 text-center">
//                         <p className="text-sm text-white/70">
//                             Don't have an account?{' '}
//                             <Link href="#" className="text-white font-semibold hover:underline transition-colors duration-200">
//                                 Sign up
//                             </Link>
//                         </p>
//                     </div>
//                 </div>

//                 {/* Decorative elements */}
//                 <div className="absolute -z-10 top-0 left-0 w-full h-full pointer-events-none">
//                     <div className="absolute top-0 left-0 w-20 h-20 bg-white/5 rounded-full blur-xl"></div>
//                     <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-xl"></div>
//                 </div>
//             </div>

//             <style>{`
//                 @keyframes pulse {
//                     0%, 100% {
//                         opacity: 0.1;
//                         transform: scale(1);
//                     }
//                     50% {
//                         opacity: 0.15;
//                         transform: scale(1.05);
//                     }
//                 }
                
//                 .animate-pulse {
//                     animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
//                 }

//                 input:-webkit-autofill,
//                 input:-webkit-autofill:hover,
//                 input:-webkit-autofill:focus {
//                     -webkit-text-fill-color: white !important;
//                     -webkit-box-shadow: 0 0 0px 1000px rgba(255, 255, 255, 0.1) inset !important;
//                     transition: background-color 5000s ease-in-out 0s;
//                 }
//             `}</style>
//         </div>
//     );
// }
