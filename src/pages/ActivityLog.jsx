import { Activity, Shield, LogIn, Lock, Database } from 'lucide-react';

const ActivityLog = () => {
    const logs = [
        { id: 1, action: 'DID Verification', details: 'Identity verified via FaceAuth', time: '2 mins ago', icon: Shield, status: 'success' },
        { id: 2, action: 'System Login', details: 'Successful login from new device', time: '1 hour ago', icon: LogIn, status: 'success' },
        { id: 3, action: 'Password Change', details: 'Master Key updated', time: '1 day ago', icon: Lock, status: 'warning' },
        { id: 4, action: 'Data Backup', details: 'Encrypted vault synced to IPFS', time: '2 days ago', icon: Database, status: 'success' },
        { id: 5, action: 'Failed Login', details: 'Invalid biometrics detected', time: '3 days ago', icon: Shield, status: 'error' },
    ];

    return (
        <div className="max-w-4xl mx-auto py-8">
            <h1 className="text-3xl font-bold text-white mb-2">Activity Log</h1>
            <p className="text-gray-400 mb-8">Audit trail of all security events and interactions.</p>

            <div className="bg-cyber-800/30 border border-cyber-700 rounded-xl overflow-hidden backdrop-blur-sm">
                <div className="grid grid-cols-1 divide-y divide-cyber-700">
                    {logs.map((log) => (
                        <div key={log.id} className="p-4 hover:bg-cyber-800/50 transition-colors flex items-center justify-between group">
                            <div className="flex items-center space-x-4">
                                <div className={`p-3 rounded-full ${log.status === 'success' ? 'bg-green-500/10 text-green-500' :
                                        log.status === 'warning' ? 'bg-yellow-500/10 text-yellow-500' :
                                            'bg-red-500/10 text-red-500'
                                    }`}>
                                    <log.icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-white font-medium group-hover:text-cyber-accent transition-colors">{log.action}</h3>
                                    <p className="text-gray-400 text-sm">{log.details}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="text-gray-500 text-xs font-mono">{log.time}</span>
                                <div className={`mt-1 text-xs px-2 py-0.5 rounded-full inline-block ${log.status === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                                        log.status === 'warning' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
                                            'bg-red-500/10 text-red-500 border border-red-500/20'
                                    }`}>
                                    {log.status.toUpperCase()}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ActivityLog;
