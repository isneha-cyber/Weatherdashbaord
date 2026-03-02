import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Register" />

            <form onSubmit={submit}>
                <div>
                    <InputLabel htmlFor="name" value="Name" />

                    <TextInput
                        id="name"
                        name="name"
                        value={data.name}
                        className="mt-1 block w-full"
                        autoComplete="name"
                        isFocused={true}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                    />

                    <InputError message={errors.name} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="email" value="Email" />

                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-1 block w-full"
                        autoComplete="username"
                        onChange={(e) => setData('email', e.target.value)}
                        required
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
                        autoComplete="new-password"
                        onChange={(e) => setData('password', e.target.value)}
                        required
                    />

                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel
                        htmlFor="password_confirmation"
                        value="Confirm Password"
                    />

                    <TextInput
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        value={data.password_confirmation}
                        className="mt-1 block w-full"
                        autoComplete="new-password"
                        onChange={(e) =>
                            setData('password_confirmation', e.target.value)
                        }
                        required
                    />

                    <InputError
                        message={errors.password_confirmation}
                        className="mt-2"
                    />
                </div>

                <div className="mt-4 flex items-center justify-end">
                    <Link
                        href={route('login')}
                        className="rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        Already registered?
                    </Link>

                    <PrimaryButton className="ms-4" disabled={processing}>
                        Register
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}

// Next
// import { useState } from 'react';

// export default function Register() {
//     const [data, setData] = useState({
//         name: '',
//         email: '',
//         password: '',
//         password_confirmation: '',
//     });
//     const [errors, setErrors] = useState({});
//     const [processing, setProcessing] = useState(false);

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         setProcessing(true);
        
//         // Simulate form submission
//         setTimeout(() => {
//             setProcessing(false);
//             alert('Registration successful! (Demo)');
//         }, 1000);
//     };

//     return (
//         <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-600">
//             {/* Animated background elements */}
//             <div className="absolute inset-0 overflow-hidden">
//                 <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-pulse"></div>
//                 <div className="absolute top-40 right-20 w-96 h-96 bg-blue-200 rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
//                 <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-indigo-200 rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-pulse delay-2000"></div>
//             </div>

//             {/* Weather elements decoration */}
//             <div className="absolute top-10 right-10 text-white text-6xl opacity-30">☀️</div>
//             <div className="absolute bottom-20 left-20 text-white text-5xl opacity-30">🌧️</div>
//             <div className="absolute top-1/3 left-10 text-white text-4xl opacity-30">⛅</div>

//             <div className="relative flex min-h-screen items-center justify-center p-4">
//                 {/* Glass card */}
//                 <div className="w-full max-w-md">
//                     <div className="backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl border border-white/20 p-8">
//                         {/* Header */}
//                         <div className="text-center mb-8">
//                             <div className="inline-block p-3 bg-white/20 rounded-2xl backdrop-blur-sm mb-4">
//                                 <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
//                                 </svg>
//                             </div>
//                             <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
//                             <p className="text-white/80">Join our weather dashboard</p>
//                         </div>

//                         <div className="space-y-5">
//                             {/* Name field */}
//                             <div>
//                                 <label htmlFor="name" className="block text-sm font-medium text-white/90 mb-2">
//                                     Name
//                                 </label>
//                                 <input
//                                     id="name"
//                                     name="name"
//                                     type="text"
//                                     value={data.name}
//                                     onChange={(e) => setData({...data, name: e.target.value})}
//                                     className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition"
//                                     placeholder="Enter your name"
//                                     required
//                                     autoFocus
//                                 />
//                                 {errors.name && <p className="mt-2 text-sm text-red-200">{errors.name}</p>}
//                             </div>

//                             {/* Email field */}
//                             <div>
//                                 <label htmlFor="email" className="block text-sm font-medium text-white/90 mb-2">
//                                     Email
//                                 </label>
//                                 <input
//                                     id="email"
//                                     name="email"
//                                     type="email"
//                                     value={data.email}
//                                     onChange={(e) => setData({...data, email: e.target.value})}
//                                     className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition"
//                                     placeholder="Enter your email"
//                                     required
//                                 />
//                                 {errors.email && <p className="mt-2 text-sm text-red-200">{errors.email}</p>}
//                             </div>

//                             {/* Password field */}
//                             <div>
//                                 <label htmlFor="password" className="block text-sm font-medium text-white/90 mb-2">
//                                     Password
//                                 </label>
//                                 <input
//                                     id="password"
//                                     name="password"
//                                     type="password"
//                                     value={data.password}
//                                     onChange={(e) => setData({...data, password: e.target.value})}
//                                     className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition"
//                                     placeholder="Create a password"
//                                     required
//                                 />
//                                 {errors.password && <p className="mt-2 text-sm text-red-200">{errors.password}</p>}
//                             </div>

//                             {/* Confirm Password field */}
//                             <div>
//                                 <label htmlFor="password_confirmation" className="block text-sm font-medium text-white/90 mb-2">
//                                     Confirm Password
//                                 </label>
//                                 <input
//                                     id="password_confirmation"
//                                     name="password_confirmation"
//                                     type="password"
//                                     value={data.password_confirmation}
//                                     onChange={(e) => setData({...data, password_confirmation: e.target.value})}
//                                     className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition"
//                                     placeholder="Confirm your password"
//                                     required
//                                 />
//                                 {errors.password_confirmation && (
//                                     <p className="mt-2 text-sm text-red-200">{errors.password_confirmation}</p>
//                                 )}
//                             </div>

//                             {/* Submit button */}
//                             <button
//                                 onClick={handleSubmit}
//                                 disabled={processing}
//                                 className="w-full py-3 px-4 bg-white/25 hover:bg-white/35 text-white font-semibold rounded-xl backdrop-blur-sm border border-white/30 transition duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
//                             >
//                                 {processing ? 'Creating Account...' : 'Register'}
//                             </button>

//                             {/* Login link */}
//                             <div className="text-center pt-4">
//                                 <a
//                                     href="#"
//                                     className="text-sm text-white/90 hover:text-white underline transition"
//                                 >
//                                     Already registered? Sign in
//                                 </a>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }