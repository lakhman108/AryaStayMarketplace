import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Property Listing Store State
 */
interface PropertyListingState {
  currentPropertyId: number | null;
  currentStep: string | null;
  completedSteps: string[];
  totalSteps: number;
}

/**
 * Property Listing Store Actions
 */
interface PropertyListingActions {
  setCurrentProperty: (propertyId: number) => void;
  setCurrentStep: (step: string) => void;
  setCompletedSteps: (steps: string[]) => void;
  setTotalSteps: (total: number) => void;
  clearPropertyListing: () => void;
}

/**
 * Property Listing Store
 * 
 * Global property listing state using Zustand
 * Persisted to localStorage for session persistence
 * 
 * Following rulebook: Use Zustand for global client state
 */
export const usePropertyListingStore = create<PropertyListingState & PropertyListingActions>()(
  persist(
    (set) => ({
      // State
      currentPropertyId: null,
      currentStep: null,
      completedSteps: [],
      totalSteps: 16,

      // Actions
      setCurrentProperty: (propertyId) =>
        set({ currentPropertyId: propertyId }),

      setCurrentStep: (step) =>
        set({ currentStep: step }),

      setCompletedSteps: (steps) =>
        set({ completedSteps: steps }),

      setTotalSteps: (total) =>
        set({ totalSteps: total }),

      clearPropertyListing: () =>
        set({
          currentPropertyId: null,
          currentStep: null,
          completedSteps: [],
          totalSteps: 16,
        }),
    }),
    {
      name: 'property-listing-storage',
      partialize: (state) => ({
        currentPropertyId: state.currentPropertyId,
        currentStep: state.currentStep,
        completedSteps: state.completedSteps,
        totalSteps: state.totalSteps,
      }),
    }
  )
);
