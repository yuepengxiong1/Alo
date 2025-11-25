// ============================================================================
// DEBUG TOOLS - For Development & Testing
// ============================================================================
// This file provides console commands for debugging and testing purposes.
// Commands are available in the browser console.
// ============================================================================

(function() {
    'use strict';
    
    // ============================================================================
    // TIME OVERRIDE SYSTEM
    // ============================================================================
    
    let timeOverride = null;
    let timeOverrideStarted = null;
    
    // Store original Date constructor
    const OriginalDate = Date;
    
    // Override Date constructor
    Date = function(...args) {
        if (args.length === 0 && timeOverride !== null) {
            // Calculate current overridden time
            const elapsed = OriginalDate.now() - timeOverrideStarted;
            return new OriginalDate(timeOverride.getTime() + elapsed);
        }
        return new OriginalDate(...args);
    };
    
    // Copy static methods
    Date.now = function() {
        if (timeOverride !== null) {
            const elapsed = OriginalDate.now() - timeOverrideStarted;
            return timeOverride.getTime() + elapsed;
        }
        return OriginalDate.now();
    };
    
    Date.parse = OriginalDate.parse;
    Date.UTC = OriginalDate.UTC;
    Date.prototype = OriginalDate.prototype;
    
    // ============================================================================
    // DEBUG COMMANDS
    // ============================================================================
    
    window.debug = {
        /**
         * Set custom date and time for the application
         * @param {string} dateTimeString - Date/time in format "YYYY-MM-DD HH:MM:SS" or any valid date string
         * @example debug.setTime("2025-12-25 08:30:00")
         * @example debug.setTime("2025-01-01")
         */
        setTime: function(dateTimeString) {
            try {
                const customDate = new OriginalDate(dateTimeString);
                if (isNaN(customDate.getTime())) {
                    console.error('❌ Invalid date/time format. Use: "YYYY-MM-DD HH:MM:SS" or "YYYY-MM-DD"');
                    console.log('💡 Example: debug.setTime("2025-12-25 08:30:00")');
                    return false;
                }
                
                timeOverride = customDate;
                timeOverrideStarted = OriginalDate.now();
                
                console.log('✅ Time set to:', customDate.toString());
                console.log('🕐 Current debug time:', new Date().toString());
                console.log('💡 Use debug.resetTime() to revert to real time');
                console.log('💡 Use debug.getTime() to check current debug time');
                
                // Dispatch custom event for components that need to update
                window.dispatchEvent(new CustomEvent('debugTimeChanged', { 
                    detail: { time: new Date() } 
                }));
                
                return true;
            } catch (error) {
                console.error('❌ Error setting time:', error.message);
                return false;
            }
        },
        
        /**
         * Reset time back to real system time
         * @example debug.resetTime()
         */
        resetTime: function() {
            timeOverride = null;
            timeOverrideStarted = null;
            console.log('✅ Time reset to real system time');
            console.log('🕐 Current time:', new Date().toString());
            
            // Dispatch custom event
            window.dispatchEvent(new CustomEvent('debugTimeChanged', { 
                detail: { time: new Date() } 
            }));
        },
        
        /**
         * Get current time (debug or real)
         * @returns {Date} Current date/time
         * @example debug.getTime()
         */
        getTime: function() {
            const now = new Date();
            console.log('🕐 Current time:', now.toString());
            console.log('📅 Date:', now.toLocaleDateString());
            console.log('⏰ Time:', now.toLocaleTimeString());
            if (timeOverride !== null) {
                console.log('🔧 Debug mode: ACTIVE');
                console.log('🎯 Override started:', new OriginalDate(timeOverrideStarted).toString());
            } else {
                console.log('🔧 Debug mode: OFF (using real time)');
            }
            return now;
        },
        
        /**
         * Add hours to current time
         * @param {number} hours - Number of hours to add (can be negative)
         * @example debug.addHours(2)
         * @example debug.addHours(-5)
         */
        addHours: function(hours) {
            const currentTime = timeOverride || new OriginalDate();
            const newTime = new OriginalDate(currentTime.getTime() + (hours * 60 * 60 * 1000));
            return this.setTime(newTime.toISOString());
        },
        
        /**
         * Add days to current time
         * @param {number} days - Number of days to add (can be negative)
         * @example debug.addDays(7)
         * @example debug.addDays(-3)
         */
        addDays: function(days) {
            const currentTime = timeOverride || new OriginalDate();
            const newTime = new OriginalDate(currentTime.getTime() + (days * 24 * 60 * 60 * 1000));
            return this.setTime(newTime.toISOString());
        },
        
        /**
         * Set time to a specific hour today
         * @param {number} hour - Hour (0-23)
         * @param {number} minute - Minute (0-59), default 0
         * @example debug.setHour(14, 30) // 2:30 PM
         */
        setHour: function(hour, minute = 0) {
            const currentTime = timeOverride || new OriginalDate();
            const newTime = new OriginalDate(currentTime);
            newTime.setHours(hour, minute, 0, 0);
            return this.setTime(newTime.toISOString());
        },
        
        /**
         * Check if debug mode is active
         * @returns {boolean} True if time is overridden
         */
        isDebugMode: function() {
            return timeOverride !== null;
        },
        
        /**
         * Clear all scheduled flights (for testing)
         * @example debug.clearFlights()
         */
        clearFlights: function() {
            localStorage.removeItem('scheduledFlights');
            console.log('✅ All scheduled flights cleared');
            window.dispatchEvent(new StorageEvent('storage', {
                key: 'scheduledFlights',
                newValue: null
            }));
        },
        
        /**
         * View all scheduled flights
         * @example debug.viewFlights()
         */
        viewFlights: function() {
            const flights = JSON.parse(localStorage.getItem('scheduledFlights') || '[]');
            console.log('✈️ Scheduled Flights:', flights.length);
            console.table(flights);
            return flights;
        },
        
        /**
         * Clear all user data (use with caution!)
         * @example debug.clearAllData()
         */
        clearAllData: function() {
            const confirm = prompt('⚠️ This will delete ALL data! Type "DELETE" to confirm:');
            if (confirm === 'DELETE') {
                localStorage.clear();
                console.log('✅ All data cleared');
                window.location.reload();
            } else {
                console.log('❌ Operation cancelled');
            }
        },
        
        /**
         * Show help for all debug commands
         * @example debug.help()
         */
        help: function() {
            console.log(`
╔════════════════════════════════════════════════════════════════╗
║                    🔧 DEBUG TOOLS - HELP                       ║
╠════════════════════════════════════════════════════════════════╣
║                                                                ║
║  TIME MANIPULATION:                                            ║
║  • debug.setTime("2025-12-25 08:30:00")                       ║
║    Set custom date and time                                    ║
║                                                                ║
║  • debug.resetTime()                                           ║
║    Reset to real system time                                   ║
║                                                                ║
║  • debug.getTime()                                             ║
║    Show current time (debug or real)                           ║
║                                                                ║
║  • debug.addHours(5)                                           ║
║    Add/subtract hours from current time                        ║
║                                                                ║
║  • debug.addDays(7)                                            ║
║    Add/subtract days from current time                         ║
║                                                                ║
║  • debug.setHour(14, 30)                                       ║
║    Set time to specific hour today (2:30 PM)                   ║
║                                                                ║
║  • debug.isDebugMode()                                         ║
║    Check if time override is active                            ║
║                                                                ║
║  FLIGHT MANAGEMENT:                                            ║
║  • debug.viewFlights()                                         ║
║    View all scheduled flights                                  ║
║                                                                ║
║  • debug.clearFlights()                                        ║
║    Clear all scheduled flights                                 ║
║                                                                ║
║  DATA MANAGEMENT:                                              ║
║  • debug.clearAllData()                                        ║
║    Clear all localStorage data (requires confirmation)         ║
║                                                                ║
║  • debug.help()                                                ║
║    Show this help message                                      ║
║                                                                ║
╠════════════════════════════════════════════════════════════════╣
║  EXAMPLES:                                                     ║
║  // Set Christmas morning                                      ║
║  debug.setTime("2025-12-25 08:00:00")                         ║
║                                                                ║
║  // Jump forward 2 days                                        ║
║  debug.addDays(2)                                              ║
║                                                                ║
║  // Set time to 3:30 PM today                                  ║
║  debug.setHour(15, 30)                                         ║
║                                                                ║
║  // Reset everything back to normal                            ║
║  debug.resetTime()                                             ║
╚════════════════════════════════════════════════════════════════╝
            `);
        }
    };
    
    // ============================================================================
    // INITIALIZATION
    // ============================================================================
    
    console.log('%c🔧 DEBUG TOOLS LOADED', 'background: #667eea; color: white; padding: 8px 16px; font-weight: bold; font-size: 14px;');
    console.log('%cType debug.help() for available commands', 'color: #667eea; font-size: 12px;');
    
    // Check if time override was saved
    const savedTimeOverride = localStorage.getItem('debugTimeOverride');
    const savedTimeOverrideStarted = localStorage.getItem('debugTimeOverrideStarted');
    if (savedTimeOverride) {
        timeOverride = new OriginalDate(parseInt(savedTimeOverride));
        timeOverrideStarted = parseInt(savedTimeOverrideStarted);
        console.log('🕐 Restored debug time:', new Date().toString());
    }
    
    // Save time override to localStorage when it changes
    window.addEventListener('debugTimeChanged', function() {
        if (timeOverride !== null) {
            localStorage.setItem('debugTimeOverride', timeOverride.getTime().toString());
            localStorage.setItem('debugTimeOverrideStarted', timeOverrideStarted.toString());
        } else {
            localStorage.removeItem('debugTimeOverride');
            localStorage.removeItem('debugTimeOverrideStarted');
        }
    });
    
})();
