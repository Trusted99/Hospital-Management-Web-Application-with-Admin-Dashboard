/**
 * supabase-client.js - Shared Supabase Client Initialization for TrustedCares Hospital
 */
(function (window) {
  'use strict';

  const SUPABASE_URL = 'https://xxpptevsvyfjtkfymxbl.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_GABBMLACnWuBwnCYl3NFOA_wkL3kwCM';

  if (window.supabase && typeof window.supabase.createClient === 'function') {
    window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    });
  } else {
    console.error('[Supabase] @supabase/supabase-js CDN not loaded.');
    window.supabaseClient = null;
  }

  window.SUPABASE_CONFIG = {
    url: SUPABASE_URL,
    anonKey: SUPABASE_ANON_KEY
  };
})(window);
