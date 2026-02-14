import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge'; // Need to create Badge
import { Textarea } from '../../components/ui/Textarea'; // Need to import Textarea
import api from '../../lib/api';
import { Edit2, Save, X } from 'lucide-react';
import Toast from '../../components/ui/Toast';

// Quick Badge component inline for now or move to UI later
const StatusBadge = ({ status }) => {
    const colors = {
        New: 'bg-blue-100 text-blue-800',
        Contacted: 'bg-yellow-100 text-yellow-800',
        Qualified: 'bg-purple-100 text-purple-800',
        Lost: 'bg-red-100 text-red-800',
        Closed: 'bg-green-100 text-green-800'
    };
    return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status] || 'bg-gray-100'}`}>
            {status}
        </span>
    );
};

const Leads = () => {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [toast, setToast] = useState(null);

    useEffect(() => {
        fetchLeads();
    }, []);

    const fetchLeads = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/api/leads');
            setLeads(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const startEdit = (lead) => {
        setEditingId(lead._id);
        setEditForm({ status: lead.status, notes: lead.notes || '' });
    };

    const saveEdit = async () => {
        try {
            const { data } = await api.patch(`/api/leads/${editingId}`, editForm);
            setLeads(leads.map(l => l._id === editingId ? data : l));
            setEditingId(null);
            setToast({ message: 'Lead updated successfully', type: 'success' });
        } catch (error) {
            setToast({ message: 'Failed to update lead', type: 'error' });
        }
    };

    if (loading) return <div>Loading leads...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-gray-800">Leads</h2>
                <Button variant="outline" onClick={fetchLeads}>Refresh</Button>
            </div>

            <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 font-medium border-b">
                            <tr>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Name</th>
                                <th className="px-6 py-4">Company</th>
                                <th className="px-6 py-4">Contact</th>
                                <th className="px-6 py-4">Source</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {leads.map((lead) => (
                                <React.Fragment key={lead._id}>
                                    <tr className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                                            {new Date(lead.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 font-medium text-gray-900">{lead.name}</td>
                                        <td className="px-6 py-4 text-gray-600">{lead.company}</td>
                                        <td className="px-6 py-4 text-gray-600">
                                            <div className="flex flex-col">
                                                <span>{lead.email}</span>
                                                <span className="text-xs text-gray-400">{lead.phone}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="capitalize">{lead.source}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {editingId === lead._id ? (
                                                <select
                                                    className="border rounded p-1 text-sm"
                                                    value={editForm.status}
                                                    onChange={e => setEditForm({ ...editForm, status: e.target.value })}
                                                >
                                                    {['New', 'Contacted', 'Qualified', 'Lost', 'Closed'].map(s => <option key={s} value={s}>{s}</option>)}
                                                </select>
                                            ) : (
                                                <StatusBadge status={lead.status} />
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            {editingId === lead._id ? (
                                                <div className="flex gap-2">
                                                    <Button size="sm" onClick={saveEdit}><Save size={14} /></Button>
                                                    <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}><X size={14} /></Button>
                                                </div>
                                            ) : (
                                                <Button size="sm" variant="ghost" onClick={() => startEdit(lead)}><Edit2 size={14} /></Button>
                                            )}
                                        </td>
                                    </tr>
                                    {/* Expanded details or notes row could go here, for now just rendering notes if editing or simplified view.
                                        Let's just show message in a sub-row always or on click. For simplicity, just showing message below name implies too cluttered. 
                                        Let's keep it simple: separate details view or just edit mode shows notes.
                                     */}
                                    <tr>
                                        <td colSpan="7" className="px-6 py-2 bg-gray-50/50 text-xs text-gray-500 border-b">
                                            <div className="mb-1"><strong>Message:</strong> {lead.message}</div>
                                            {editingId === lead._id ? (
                                                <div className="flex gap-2 items-center mt-2">
                                                    <strong>Notes:</strong>
                                                    <Textarea
                                                        className="h-16 text-xs"
                                                        value={editForm.notes}
                                                        onChange={e => setEditForm({ ...editForm, notes: e.target.value })}
                                                    />
                                                </div>
                                            ) : lead.notes && (
                                                <div className="mt-1 text-blue-800 bg-blue-50 p-2 rounded inline-block"><strong>Notes:</strong> {lead.notes}</div>
                                            )}
                                        </td>
                                    </tr>
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        </div>
    );
};

export default Leads;
