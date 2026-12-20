import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';
import { clearMcpLogs } from './mcp/logStore';

describe('Swiggy Campus full journey', () => {
  beforeEach(() => {
    clearMcpLogs();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders S1 with Problem Lens, Demo Controls, and initial MCP log', async () => {
    render(<App />);
    expect(screen.getByText('Campus Pass & Skip-the-Mess')).toBeTruthy();
    expect(screen.getByText('Solves P3')).toBeTruthy();
    await waitFor(() => {
      expect(screen.getByText('search_restaurants')).toBeTruthy();
    });
  });

  it('walks S1 -> S8 in reduced-motion mode and logs >= 5 MCP calls', async () => {
    render(<App />);

    // Enable reduced motion for instant verify
    fireEvent.click(screen.getByLabelText('Reduced motion'));

    // S1: Verify College ID -> Browse Hostel Pools
    fireEvent.click(screen.getByRole('button', { name: 'Verify College ID' }));
    fireEvent.click(screen.getByRole('button', { name: /Browse Hostel Pools/i }));

    // S2: Pick Meal & Join Pool -> S3
    expect(screen.getByText('Hostel 4 Pools')).toBeTruthy();
    const joinBtns = screen.getAllByRole('button', { name: /Pick Meal & Join Pool/i });
    fireEvent.click(joinBtns[0]);

    // S3: Join Pool & Lock 15% Off -> S4
    await waitFor(() => {
      expect(screen.getByText('8 PM Dinner Drop')).toBeTruthy();
    });
    fireEvent.click(screen.getByRole('button', { name: /Join Pool & Lock 15% Off/i }));

    // S4: Pay via Mock UPI -> S5
    await waitFor(() => {
      expect(screen.getByText('Pool Checkout')).toBeTruthy();
    });
    fireEvent.click(screen.getByRole('button', { name: /Pay .* via Mock UPI/i }));

    // S5: Confirm Handoff -> S6
    await waitFor(() => {
      expect(screen.getByText('Last-100m Handoff')).toBeTruthy();
    });
    fireEvent.click(screen.getByRole('button', { name: /Confirm Handoff & Track Order/i }));

    // S6: Enter OTP & Open Locker -> S7
    await waitFor(() => {
      expect(screen.getByText('Live Tracking & Pickup')).toBeTruthy();
    });
    fireEvent.click(screen.getByRole('button', { name: 'Fill 4821' }));
    fireEvent.click(screen.getByRole('button', { name: 'Open Heated Locker' }));
    expect(screen.getByText('✓ Locker B-12 Opened!')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Complete Pickup & View Savings/i }));

    // S7: Savings Summary -> S8
    expect(screen.getByText('Your Campus Savings')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Open Swiggy Ops Dashboard/i }));

    // S8: Ops Dashboard
    expect(screen.getByText('Swiggy Ops Dashboard')).toBeTruthy();
    expect(screen.getByText(/14 Orders · 1 Rider/i)).toBeTruthy();

    // MCP log has all 5 calls
    expect(screen.getByText(/5 calls/i)).toBeTruthy();
  });
});
