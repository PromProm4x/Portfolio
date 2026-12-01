import React from 'react';
import { ArrowLeft } from 'lucide-react';
export default function NotFound(){return <main className="not-found"><div className="eyebrow"><span/> LOST IN THE CODE</div><div className="error-code">404</div><h1>There’s nothing here.</h1><p>The page you’re looking for may have moved or doesn’t exist.</p><a className="button button-primary" href="/"><ArrowLeft size={16}/> Back to home</a></main>}
