import React, { useState, useEffect } from 'react';
import fetchWithToken from '../services/api';
import ConfirmationModal from '../components/ConfirmationModal';
import { Send, CheckCircle2, ShieldCheck, Download, Check, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TransferMoney = () => {
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [selectedBeneficiaryId, setSelectedBeneficiaryId] = useState('');
  const [receiverAccount, setReceiverAccount] = useState('');
  const [recipientInfo, setRecipientInfo] = useState(null);
  const [recipientLookupStatus, setRecipientLookupStatus] = useState('idle'); // idle, loading, found, not_found
  const [amount, setAmount] = useState('');
  const [remarks, setRemarks] = useState('');
  const [error, setError] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [transferSuccess, setTransferSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    loadAccountAndBeneficiaries();
  }, []);

  const loadAccountAndBeneficiaries = async () => {
    try {
      const accRes = await fetchWithToken('/accounts');
      if (accRes.accounts && accRes.accounts.length > 0) {
        setAccounts(accRes.accounts);
        setSelectedAccount(accRes.accounts[0]);
      }

      const benRes = await fetchWithToken('/beneficiaries');
      if (benRes.beneficiaries) {
        setBeneficiaries(benRes.beneficiaries);
      }
    } catch (err) {
      console.error('Error loading account or beneficiaries:', err);
    }
  };

  const handleBeneficiarySelect = (e) => {
    const benId = e.target.value;
    setSelectedBeneficiaryId(benId);
    if (benId) {
      const ben = beneficiaries.find((b) => b._id === benId);
      if (ben) {
        setReceiverAccount(ben.accountNumber);
        setRecipientInfo({
          holderName: ben.name,
          bankName: ben.bankName,
          accountNumber: ben.accountNumber,
          isExternal: ben.bankName !== 'Mahee Bank'
        });
        setRecipientLookupStatus('found');
      }
    } else {
      setReceiverAccount('');
      setRecipientInfo(null);
      setRecipientLookupStatus('idle');
    }
  };

  const handleReceiverAccountChange = async (e) => {
    const val = e.target.value.trim();
    setReceiverAccount(val);
    setSelectedBeneficiaryId('');

    if (val.length >= 10) {
      setRecipientLookupStatus('loading');
      try {
        const res = await fetchWithToken(`/accounts/lookup/${val}`);
        if (res.success) {
          setRecipientInfo({
            holderName: res.holderName,
            bankName: res.bankName,
            accountNumber: res.accountNumber,
            isExternal: false
          });
          setRecipientLookupStatus('found');
        } else {
          setRecipientInfo(null);
          setRecipientLookupStatus('not_found');
        }
      } catch (err) {
        setRecipientInfo(null);
        setRecipientLookupStatus('not_found');
      }
    } else {
      setRecipientInfo(null);
      setRecipientLookupStatus('idle');
    }
  };

  const handleReviewTransfer = (e) => {
    e.preventDefault();
    setError('');

    const transferAmt = Number(amount);
    if (isNaN(transferAmt) || transferAmt <= 0) {
      setError('Please enter a valid transfer amount.');
      return;
    }

    if (!receiverAccount) {
      setError('Please select a beneficiary or enter a receiver account number.');
      return;
    }

    if (selectedAccount && selectedAccount.accountNumber === receiverAccount) {
      setError('Cannot transfer money to your own source account.');
      return;
    }

    if (selectedAccount && selectedAccount.balance < transferAmt) {
      setError('Insufficient balance for this transaction.');
      return;
    }

    setShowConfirmModal(true);
  };

  const handleExecuteTransfer = async () => {
    setShowConfirmModal(false);
    setLoading(true);
    setError('');

    try {
      const res = await fetchWithToken('/transactions/transfer', {
        method: 'POST',
        body: JSON.stringify({
          senderAccountNumber: selectedAccount?.accountNumber,
          receiverAccountNumber: receiverAccount,
          beneficiaryId: selectedBeneficiaryId || undefined,
          amount: Number(amount),
          remarks
        })
      });

      if (res.success) {
        setTransferSuccess(res.transaction);
        // Refresh local balance
        setSelectedAccount((prev) => (prev ? { ...prev, balance: prev.balance - Number(amount) } : prev));
      }
    } catch (err) {
      setError(err.message || 'Transfer failed. Please check balance or receiver account.');
    } finally {
      setLoading(false);
    }
  };

  if (transferSuccess) {
    return (
      <div style={{ maxWidth: '600px', margin: '2rem auto' }}>
        <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <div style={{ display: 'inline-flex', padding: '1rem', backgroundColor: '#ecfdf5', color: '#10b981', borderRadius: '50%', marginBottom: '1rem' }}>
            <CheckCircle2 size={48} />
          </div>

          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.25rem' }}>
            Transfer Successful
          </h2>
          <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '1.5rem' }}>
            Funds have been debited from your savings account and credited to receiver instantly.
          </p>

          <div style={{ backgroundColor: '#f8fafc', padding: '1.25rem', borderRadius: '10px', textAlign: 'left', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: '#64748b' }}>Transaction ID:</span>
              <span style={{ fontWeight: '600', fontFamily: 'monospace' }}>{transferSuccess.transactionId}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: '#64748b' }}>Amount Transferred:</span>
              <span style={{ fontWeight: '700', color: '#10b981' }}>₹{Number(transferSuccess.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: '#64748b' }}>From Account:</span>
              <span style={{ fontWeight: '600' }}>{transferSuccess.senderAccount}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: '#64748b' }}>To Recipient:</span>
              <span style={{ fontWeight: '600' }}>{transferSuccess.receiverName || 'Beneficiary'} ({transferSuccess.receiverAccount})</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: '#64748b' }}>Remarks:</span>
              <span>{transferSuccess.remarks || 'None'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>Date & Time:</span>
              <span>{new Date(transferSuccess.transactionDate).toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button
              onClick={() => alert(`Official Bank Receipt downloaded for Txn ID: ${transferSuccess.transactionId}`)}
              className="btn btn-secondary"
            >
              <Download size={16} /> Download Receipt
            </button>
            <button onClick={() => navigate('/dashboard')} className="btn btn-primary">
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>Transfer Money</h1>
        <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Send funds instantly to saved beneficiaries or any Mahee Bank account</p>
      </div>

      <div className="card">
        {/* Source Account Selection */}
        <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '8px', padding: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#1e40af', textTransform: 'uppercase', fontWeight: '600' }}>Source Account</div>
              {accounts.length > 1 ? (
                <select
                  className="form-control"
                  style={{ marginTop: '0.25rem', fontWeight: '600', padding: '0.25rem 0.5rem' }}
                  value={selectedAccount?._id || ''}
                  onChange={(e) => {
                    const acc = accounts.find((a) => a._id === e.target.value);
                    if (acc) setSelectedAccount(acc);
                  }}
                >
                  {accounts.map((acc) => (
                    <option key={acc._id} value={acc._id}>
                      {acc.accountNumber} ({acc.accountType} - ₹{Number(acc.balance).toLocaleString('en-IN')})
                    </option>
                  ))}
                </select>
              ) : (
                <div style={{ fontSize: '0.9375rem', fontWeight: '700', color: '#1e3a8a', marginTop: '2px' }}>
                  {selectedAccount?.accountNumber || '100024567890'} ({selectedAccount?.accountType || 'Savings'})
                </div>
              )}
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.75rem', color: '#1e40af' }}>Available Balance</div>
              <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#1e3a8a' }}>
                ₹{Number(selectedAccount?.balance ?? 50000).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '0.75rem 1rem', borderRadius: '8px', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleReviewTransfer}>
          <div className="form-group">
            <label className="form-label">Select Saved Beneficiary (Optional)</label>
            <select className="form-control" value={selectedBeneficiaryId} onChange={handleBeneficiarySelect}>
              <option value="">-- Choose from saved payees --</option>
              {beneficiaries.map((b) => (
                <option key={b._id} value={b._id}>
                  {b.nickname || b.name} ({b.accountNumber} - {b.bankName})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Receiver Account Number</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. 100089012345"
              value={receiverAccount}
              onChange={handleReceiverAccountChange}
              required
            />
            {recipientLookupStatus === 'loading' && (
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '4px' }}>
                Verifying account details with Mahee Bank...
              </div>
            )}
            {recipientLookupStatus === 'found' && recipientInfo && (
              <div style={{ fontSize: '0.8125rem', color: '#047857', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', padding: '0.375rem 0.625rem', borderRadius: '6px', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                <Check size={14} color="#16a34a" />
                <span><strong>Verified Recipient:</strong> {recipientInfo.holderName} ({recipientInfo.bankName})</span>
              </div>
            )}
            {recipientLookupStatus === 'not_found' && (
              <div style={{ fontSize: '0.75rem', color: '#b45309', backgroundColor: '#fffbeb', border: '1px solid #fef3c7', padding: '0.375rem 0.625rem', borderRadius: '6px', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                <AlertCircle size={14} color="#d97706" />
                <span>Account not found in Mahee Bank. Will process as External Bank NEFT/IMPS Transfer.</span>
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Amount (₹)</label>
            <input
              type="number"
              className="form-control"
              placeholder="Enter transfer amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Remarks / Description</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Rent payment / Family support / Consultation"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.75rem', fontSize: '1rem', fontWeight: '600', marginTop: '1rem' }}
            disabled={loading}
          >
            <Send size={18} /> {loading ? 'Processing...' : 'Review Transfer'}
          </button>
        </form>
      </div>

      <ConfirmationModal
        isOpen={showConfirmModal}
        title="Confirm Money Transfer"
        onConfirm={handleExecuteTransfer}
        onCancel={() => setShowConfirmModal(false)}
        confirmText="Confirm & Send Funds"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div>Please review the transfer details before authorizing the debit:</div>
          <div style={{ padding: '0.875rem', backgroundColor: '#f8fafc', borderRadius: '8px', fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>From Account:</span>
              <span style={{ fontWeight: '600' }}>{selectedAccount?.accountNumber}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>To Recipient:</span>
              <span style={{ fontWeight: '600' }}>{recipientInfo?.holderName || 'External Payee'} ({receiverAccount})</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>Transfer Amount:</span>
              <span style={{ fontWeight: '700', color: '#10b981', fontSize: '1rem' }}>₹{Number(amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>Remarks:</span>
              <span>{remarks || 'N/A'}</span>
            </div>
          </div>
        </div>
      </ConfirmationModal>
    </div>
  );
};

export default TransferMoney;
