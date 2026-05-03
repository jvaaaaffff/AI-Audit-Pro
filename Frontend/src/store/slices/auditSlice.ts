import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ToolOption {
  id: string;
  name: string;
  plan: string;
  seats: number;
  spend: number;
}

interface AuditState {
  companySize: string;
  useCase: string;
  tools: ToolOption[];
  step: number;
  reportSaved: boolean;
}

const initialState: AuditState = {
  companySize: '1-10',
  useCase: '',
  tools: [],
  step: 1,
  reportSaved: false,
};

const auditSlice = createSlice({
  name: 'audit',
  initialState,
  reducers: {
    setCompanyDetails: (state, action: PayloadAction<{ size: string; useCase: string }>) => {
      state.companySize = action.payload.size;
      state.useCase = action.payload.useCase;
    },
    addTool: (state, action: PayloadAction<ToolOption>) => {
      state.tools.push(action.payload);
    },
    updateTool: (state, action: PayloadAction<{ id: string; updates: Partial<ToolOption> }>) => {
      const tool = state.tools.find((t) => t.id === action.payload.id);
      if (tool) {
        Object.assign(tool, action.payload.updates);
      }
    },
    removeTool: (state, action: PayloadAction<string>) => {
      state.tools = state.tools.filter((t) => t.id !== action.payload);
    },
    setStep: (state, action: PayloadAction<number>) => {
      state.step = action.payload;
    },
    setReportSaved: (state, action: PayloadAction<boolean>) => {
      state.reportSaved = action.payload;
    },
    resetAudit: () => initialState,
  },
});

export const {
  setCompanyDetails,
  addTool,
  updateTool,
  removeTool,
  setStep,
  setReportSaved,
  resetAudit,
} = auditSlice.actions;
export default auditSlice.reducer;
