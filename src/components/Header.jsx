import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
		const [open, setOpen] = useState(false);

		return (
		<header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
			<div className="max-w-7xl mx-auto px-6 py-3">
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-2">
						<div className="flex items-center">
							<svg className="w-8 h-8" viewBox="0 0 40 40" fill="none">
								<path d="M20 2L8 10V30C8 35.5 14 38 20 38C26 38 32 35.5 32 30V10L20 2Z" fill="#00b8a9" stroke="#00b8a9" strokeWidth="2"/>
								<path d="M20 10V28" stroke="white" strokeWidth="2"/>
							</svg>
							<h1 className="text-2xl font-bold text-gray-900 ml-2">AERTRIP</h1>
						</div>
					</div>

							<nav className="hidden md:flex items-center gap-8">
						<NavLink to="/" end className={({isActive}) => `flex items-center gap-2 font-medium transition ${isActive ? 'text-primary' : 'text-gray-700 hover:text-primary'}`}>
							<span>✈️</span> Flight
						</NavLink>
						<NavLink to="/hotel" className={({isActive}) => `flex items-center gap-2 font-medium transition ${isActive ? 'text-primary' : 'text-gray-700 hover:text-primary'}`}>
							<span>🏨</span> Hotel
						</NavLink>
						<NavLink to="/visa" className={({isActive}) => `flex items-center gap-2 font-medium transition ${isActive ? 'text-primary' : 'text-gray-700 hover:text-primary'}`}>
							<span>📋</span> Visa
						</NavLink>
						<NavLink to="/holidays" className={({isActive}) => `flex items-center gap-2 font-medium transition ${isActive ? 'text-primary' : 'text-gray-700 hover:text-primary'}`}>
							<span>🎉</span> Holidays
						</NavLink>
						<a href="#" className="flex items-center gap-2 text-gray-700 hover:text-primary font-medium transition">
							<span>🌍</span> AI Trip
						</a>
						<a href="#" className="flex items-center gap-2 text-gray-700 hover:text-primary font-medium transition">
							<span>💱</span> Forex
						</a>
					</nav>
							{/* Mobile hamburger */}
							<div className="flex items-center gap-4">
								<button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu" className="md:hidden p-2 rounded-md border border-gray-200">
									<svg className="w-6 h-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
										{open ? (
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
										) : (
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
										)}
									</svg>
								</button>

								<div className="hidden md:block">
									<button className="px-6 py-2 text-primary border-2 border-primary rounded-lg font-semibold hover:bg-primary hover:text-white transition">
										Login/Signup
									</button>
								</div>
							</div>
				</div>
			</div>

					{/* Mobile menu panel */}
					<div className={`md:hidden bg-white border-t border-gray-100 shadow-sm ${open ? 'block' : 'hidden'}`}>
						<div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
							<NavLink to="/" end onClick={() => setOpen(false)} className={({isActive}) => `flex items-center gap-2 font-medium transition ${isActive ? 'text-primary' : 'text-gray-700 hover:text-primary'}`}>
								<span>✈️</span> Flight
							</NavLink>
							<NavLink to="/hotel" onClick={() => setOpen(false)} className={({isActive}) => `flex items-center gap-2 font-medium transition ${isActive ? 'text-primary' : 'text-gray-700 hover:text-primary'}`}>
								<span>🏨</span> Hotel
							</NavLink>
							<NavLink to="/visa" onClick={() => setOpen(false)} className={({isActive}) => `flex items-center gap-2 font-medium transition ${isActive ? 'text-primary' : 'text-gray-700 hover:text-primary'}`}>
								<span>📋</span> Visa
							</NavLink>
							<NavLink to="/holidays" onClick={() => setOpen(false)} className={({isActive}) => `flex items-center gap-2 font-medium transition ${isActive ? 'text-primary' : 'text-gray-700 hover:text-primary'}`}>
								<span>🎉</span> Holidays
							</NavLink>
							<a href="#" className="flex items-center gap-2 text-gray-700 hover:text-primary font-medium transition">🌍 AI Trip</a>
							<a href="#" className="flex items-center gap-2 text-gray-700 hover:text-primary font-medium transition">💱 Forex</a>
							<div className="pt-2">
								<button className="w-full px-4 py-2 text-primary border-2 border-primary rounded-lg font-semibold hover:bg-primary hover:text-white transition">Login/Signup</button>
							</div>
						</div>
					</div>
		</header>
	);
};

export default Header;
