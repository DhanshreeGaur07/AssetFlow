import React from 'react';
import { X, UploadCloud, File, Image as ImageIcon } from 'lucide-react';

const RegisterAssetModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const InputField = ({ label, type = "text", placeholder }) => (
    <div className="flex flex-col gap-1.5">
      <label className="text-[14px] font-medium text-content">{label}</label>
      <input 
        type={type} 
        placeholder={placeholder}
        className="h-[48px] px-3 bg-white border border-border rounded-lg text-[14px] text-content placeholder:text-secondary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-shadow w-full"
      />
    </div>
  );

  const SelectField = ({ label, options }) => (
    <div className="flex flex-col gap-1.5">
      <label className="text-[14px] font-medium text-content">{label}</label>
      <select className="h-[48px] px-3 bg-white border border-border rounded-lg text-[14px] text-content focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-shadow w-full appearance-none">
        <option value="" disabled selected>Select {label}</option>
        {options.map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
      </select>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-xl w-full max-w-[800px] shadow-2xl my-8 relative flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border shrink-0">
          <h2 className="font-display font-bold text-[22px] text-content">Register New Asset</h2>
          <button onClick={onClose} className="p-2 text-secondary hover:text-content hover:bg-sidebar-hover rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto flex flex-col gap-8">
          
          {/* Basic Information */}
          <section>
            <h3 className="font-semibold text-[16px] text-content mb-4 border-b border-border pb-2">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField label="Asset Name" placeholder="e.g. MacBook Pro 16&quot;" />
              <InputField label="Asset Tag" placeholder="e.g. AF-0012" />
              <SelectField label="Category" options={['Electronics', 'Furniture', 'Vehicles', 'Lab Equipment']} />
              <SelectField label="Asset Type" options={['Laptop', 'Monitor', 'Chair', 'Projector']} />
              <InputField label="Brand" placeholder="e.g. Apple, Dell" />
              <InputField label="Model" placeholder="e.g. M3 Max" />
              <InputField label="Serial Number" placeholder="Enter alphanumeric serial" />
              <InputField label="Barcode" placeholder="Scan or enter barcode" />
              <InputField label="QR Code" placeholder="Scan or enter QR code" />
            </div>
            <div className="mt-4">
              <label className="text-[14px] font-medium text-content mb-1.5 block">Description</label>
              <textarea 
                className="w-full min-h-[100px] p-3 bg-white border border-border rounded-lg text-[14px] focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-shadow resize-y"
                placeholder="Detailed description of the asset..."
              />
            </div>
          </section>

          {/* Purchase Information */}
          <section>
            <h3 className="font-semibold text-[16px] text-content mb-4 border-b border-border pb-2">Purchase Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField label="Vendor" placeholder="e.g. Amazon Business" />
              <InputField label="Purchase Date" type="date" />
              <InputField label="Purchase Cost ($)" type="number" placeholder="0.00" />
              <InputField label="Invoice Number" placeholder="e.g. INV-2024-001" />
              <InputField label="Warranty Expiry" type="date" />
              <SelectField label="Depreciation Method" options={['Straight Line', 'Declining Balance', 'None']} />
            </div>
          </section>

          {/* Location Information */}
          <section>
            <h3 className="font-semibold text-[16px] text-content mb-4 border-b border-border pb-2">Location Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SelectField label="Building" options={['HQ Bengaluru', 'Mumbai Office', 'Delhi Hub']} />
              <InputField label="Floor" placeholder="e.g. Floor 2" />
              <SelectField label="Department" options={['IT', 'HR', 'Finance', 'Operations', 'Design']} />
              <InputField label="Storage Area" placeholder="e.g. IT Storage Room A" />
              <InputField label="Current Location" placeholder="e.g. Desk 42" />
            </div>
          </section>

          {/* Assignment & Maintenance */}
          <section>
            <h3 className="font-semibold text-[16px] text-content mb-4 border-b border-border pb-2">Assignment & Maintenance</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SelectField label="Assigned Employee" options={['Priya Shah', 'Rahul Kumar', 'Sarah Jenkins', 'Unassigned']} />
              <SelectField label="Manager" options={['Anita Desai', 'John Doe']} />
              <InputField label="Allocation Date" type="date" />
              <InputField label="Expected Return" type="date" />
              <SelectField label="Asset Owner" options={['IT Services', 'Facilities', 'Fleet Management']} />
              <SelectField label="Maintenance Cycle" options={['Monthly', 'Quarterly', 'Annually', 'None']} />
              <InputField label="Last Service" type="date" />
              <InputField label="Next Service" type="date" />
              <InputField label="Maintenance Vendor" placeholder="e.g. Dell Support" />
            </div>
          </section>

          {/* Uploads */}
          <section>
            <h3 className="font-semibold text-[16px] text-content mb-4 border-b border-border pb-2">Uploads</h3>
            
            <div className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center bg-background hover:bg-sidebar-hover transition-colors cursor-pointer text-center group">
              <div className="w-[48px] h-[48px] bg-white rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <UploadCloud size={24} className="text-accent" />
              </div>
              <p className="text-[15px] font-medium text-content mb-1">Click to upload or drag and drop</p>
              <p className="text-[13px] text-secondary">SVG, PNG, JPG, PDF or CSV (max. 10MB)</p>
            </div>

            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {['Invoice', 'Warranty', 'Images', 'Manual'].map((doc, i) => (
                <div key={i} className="border border-border rounded-lg p-3 flex flex-col items-center text-center hover:bg-sidebar-hover cursor-pointer transition-colors">
                  {i === 2 ? <ImageIcon size={24} className="text-secondary mb-2" /> : <File size={24} className="text-secondary mb-2" />}
                  <span className="text-[12px] font-medium text-content">Add {doc}</span>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border bg-sidebar-active shrink-0 flex flex-col-reverse sm:flex-row justify-between items-center gap-3 rounded-b-xl">
          <button 
            onClick={onClose}
            className="w-full sm:w-auto h-[44px] px-6 bg-white border border-border text-content text-[15px] font-medium rounded-lg hover:bg-btn-secondary-bg transition-colors shadow-sm"
          >
            Cancel
          </button>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <button className="w-full sm:w-auto h-[44px] px-6 bg-white border border-border text-content text-[15px] font-medium rounded-lg hover:bg-btn-secondary-bg transition-colors shadow-sm">
              Save Draft
            </button>
            <button className="w-full sm:w-auto h-[44px] px-8 bg-primary text-white text-[15px] font-medium rounded-lg hover:bg-content transition-colors">
              Register Asset
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RegisterAssetModal;
