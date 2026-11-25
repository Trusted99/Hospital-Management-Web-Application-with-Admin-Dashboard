/**
 * api.js - Real-time Supabase Backend Client for TrustedCares Hospital Admin Dashboard
 */
const API = (function () {
  'use strict';

  const DEFAULT_AVATARS = [
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'
  ];

  function getClient() {
    if (!window.supabaseClient) {
      throw new Error('Supabase client is not initialized.');
    }
    return window.supabaseClient;
  }

  function toUiStatus(dbStatus) {
    const s = String(dbStatus || 'pending').toLowerCase();
    if (s === 'pending') return 'PENDING_REVIEW';
    if (s === 'confirmed') return 'CONFIRMED';
    if (s === 'completed') return 'COMPLETED';
    if (s === 'cancelled') return 'CANCELLED';
    return s.toUpperCase();
  }

  function toDbStatus(uiStatus) {
    const s = String(uiStatus || 'pending').toUpperCase();
    if (s === 'PENDING_REVIEW' || s === 'PENDING') return 'pending';
    if (s === 'CONFIRMED') return 'confirmed';
    if (s === 'COMPLETED') return 'completed';
    if (s === 'CANCELLED' || s === 'DECLINED') return 'cancelled';
    return s.toLowerCase();
  }

  function toDbUrgency(uiUrgency) {
    const u = String(uiUrgency || 'medium').toLowerCase();
    if (['low', 'medium', 'high', 'emergency'].includes(u)) return u;
    return 'medium';
  }

  function pickAvatar(seedStr) {
    let hash = 0;
    const str = String(seedStr || 'patient');
    for (let i = 0; i < str.length; i++) {
      hash = ((hash << 5) - hash) + str.charCodeAt(i);
      hash |= 0;
    }
    return DEFAULT_AVATARS[Math.abs(hash) % DEFAULT_AVATARS.length];
  }

  function mapAppointmentRow(row) {
    if (!row) return null;
    const genderRaw = row.patient_gender ? String(row.patient_gender) : '';
    const genderLabel = genderRaw
      ? genderRaw.charAt(0).toUpperCase() + genderRaw.slice(1).toLowerCase()
      : 'Patient';

    return {
      id: row.id,
      reference: row.reference_number || ('APT-' + String(row.id).slice(0, 8).toUpperCase()),
      patientName: row.patient_name || 'Walk-in Patient',
      phone: row.patient_phone || 'No phone',
      email: row.patient_email || '',
      gender: genderLabel,
      age: null,
      department: (row.departments && row.departments.name) || 'General Medicine',
      departmentId: row.department_id || null,
      doctorId: row.doctor_id || null,
      doctorName: (row.doctors && row.doctors.full_name) || 'Unassigned',
      symptoms: row.symptoms || '',
      preferredDate: row.preferred_date || '',
      preferredTime: row.preferred_time || '',
      confirmedDate: row.confirmed_date || '',
      confirmedTime: row.confirmed_time || '',
      urgency: String(row.urgency || 'medium').toUpperCase(),
      status: toUiStatus(row.status),
      triageNote: row.triage_note || '',
      avatar: pickAvatar(row.patient_name || row.id),
      createdAt: row.created_at,
      updatedAt: row.updated_at
    };
  }

  function formatTodayLabel() {
    return new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  function padTwo(n) {
    const num = Number(n) || 0;
    return num < 10 ? '0' + num : String(num);
  }

  return {
    async getDepartments() {
      const sb = getClient();
      const { data, error } = await sb
        .from('departments')
        .select('id, name, slug, icon, is_active')
        .eq('is_active', true)
        .order('display_order', { ascending: true })
        .order('name', { ascending: true });

      if (error) {
        console.error('[API] getDepartments error:', error);
        return [];
      }
      return data || [];
    },

    async getDoctors() {
      const sb = getClient();
      const { data, error } = await sb
        .from('doctors')
        .select('id, full_name, title, specialty, department_id, is_active, departments(name)')
        .eq('is_active', true)
        .order('display_order', { ascending: true })
        .order('full_name', { ascending: true });

      if (error) {
        console.error('[API] getDoctors error:', error);
        return [];
      }
      return data || [];
    },

    async getDashboardSummary() {
      const sb = getClient();
      const { data, error } = await sb.rpc('get_admin_dashboard_summary');
      if (error) {
        console.error('[API] getDashboardSummary error:', error);
        return {
          totalPatients: '0',
          todayPatients: '00',
          todayAppointments: '00',
          pendingReviewCount: 0,
          dateLabel: formatTodayLabel()
        };
      }

      const totalAppts = Number(data?.total_appointments || 0);
      const pendingToday = Number(data?.pending_today || 0);
      const confirmedToday = Number(data?.confirmed_today || 0);
      const todayTotal = pendingToday + confirmedToday;

      return {
        totalPatients: String(totalAppts),
        todayPatients: padTwo(confirmedToday),
        todayAppointments: padTwo(todayTotal),
        pendingReviewCount: Number(data?.pending_review_count || 0),
        totalDoctors: Number(data?.total_doctors || 0),
        totalDepartments: Number(data?.total_departments || 0),
        dateLabel: formatTodayLabel()
      };
    },

    async getTodaySchedule() {
      const sb = getClient();
      const todayIso = new Date().toISOString().split('T')[0];

      let { data, error } = await sb
        .from('appointments')
        .select('id, patient_name, symptoms, preferred_time, confirmed_time, status, departments(name)')
        .eq('preferred_date', todayIso)
        .in('status', ['confirmed', 'pending'])
        .order('preferred_time', { ascending: true })
        .limit(8);

      if (error) {
        console.error('[API] getTodaySchedule error:', error);
        return [];
      }

      if (!data || data.length === 0) {
        const fallback = await sb
          .from('appointments')
          .select('id, patient_name, symptoms, preferred_time, confirmed_time, status, departments(name)')
          .eq('status', 'confirmed')
          .order('preferred_date', { ascending: false })
          .limit(6);
        data = fallback.data || [];
      }

      return data.map(row => ({
        id: row.id,
        patientName: row.patient_name || 'Patient',
        diagnosis: (row.departments && row.departments.name) || (row.symptoms ? row.symptoms.slice(0, 32) : 'Clinical Consultation'),
        time: row.confirmed_time || row.preferred_time || 'Scheduled',
        status: toUiStatus(row.status),
        avatar: pickAvatar(row.patient_name || row.id)
      }));
    },

    async getPendingRequests() {
      const sb = getClient();
      const { data, error } = await sb
        .from('appointments')
        .select('*, departments(id, name), doctors(id, full_name, specialty)')
        .eq('status', 'pending')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('[API] getPendingRequests error:', error);
        return [];
      }
      return (data || []).map(mapAppointmentRow);
    },

    async getAllAppointments() {
      const sb = getClient();
      const { data, error } = await sb
        .from('appointments')
        .select('*, departments(id, name), doctors(id, full_name, specialty)')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('[API] getAllAppointments error:', error);
        return [];
      }
      return (data || []).map(mapAppointmentRow);
    },

    async addAppointment(appt) {
      const sb = getClient();
      const ref = appt.reference || ('APT-2026-' + Math.random().toString(36).substring(2, 6).toUpperCase());

      let departmentId = appt.departmentId || null;
      if (!departmentId && appt.department) {
        const { data: deptRow } = await sb
          .from('departments')
          .select('id')
          .ilike('name', `%${appt.department}%`)
          .limit(1)
          .maybeSingle();
        if (deptRow) departmentId = deptRow.id;
      }

      if (!departmentId) {
        const { data: firstDept } = await sb
          .from('departments')
          .select('id')
          .eq('is_active', true)
          .limit(1)
          .single();
        if (firstDept) departmentId = firstDept.id;
      }

      const insertPayload = {
        reference_number: ref,
        patient_name: appt.patientName || 'Walk-in Patient',
        patient_phone: appt.phone || 'N/A',
        patient_email: appt.email || null,
        department_id: departmentId,
        doctor_id: appt.doctorId || null,
        preferred_date: appt.preferredDate || new Date().toISOString().split('T')[0],
        preferred_time: appt.preferredTime || '09:30 AM',
        symptoms: appt.symptoms || 'Clinical consultation requested',
        urgency: toDbUrgency(appt.urgency),
        status: 'pending'
      };

      const { data, error } = await sb
        .from('appointments')
        .insert(insertPayload)
        .select('*, departments(id, name), doctors(id, full_name, specialty)')
        .single();

      if (error) {
        console.error('[API] addAppointment error:', error);
        throw error;
      }
      return mapAppointmentRow(data);
    },

    async updateAppointment(id, fields) {
      const sb = getClient();
      const dbPatch = {};
      if (fields.patientName !== undefined) dbPatch.patient_name = fields.patientName;
      if (fields.phone !== undefined) dbPatch.patient_phone = fields.phone;
      if (fields.email !== undefined) dbPatch.patient_email = fields.email;
      if (fields.symptoms !== undefined) dbPatch.symptoms = fields.symptoms;
      if (fields.urgency !== undefined) dbPatch.urgency = toDbUrgency(fields.urgency);
      if (fields.status !== undefined) dbPatch.status = toDbStatus(fields.status);
      if (fields.departmentId !== undefined) dbPatch.department_id = fields.departmentId;
      if (fields.doctorId !== undefined) dbPatch.doctor_id = fields.doctorId;
      if (fields.triageNote !== undefined) dbPatch.triage_note = fields.triageNote;

      const { error } = await sb
        .from('appointments')
        .update(dbPatch)
        .eq('id', id);

      if (error) {
        console.error('[API] updateAppointment error:', error);
        return { success: false, error: error.message };
      }
      return { success: true };
    },

    async deleteAppointment(id) {
      const sb = getClient();
      const { error } = await sb
        .from('appointments')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('[API] deleteAppointment error:', error);
        return { success: false, error: error.message };
      }
      return { success: true };
    },

    async triageAppointment(id, payload) {
      const sb = getClient();

      // Update urgency/department if modified during triage
      const prePatch = {};
      if (payload.urgency) prePatch.urgency = toDbUrgency(payload.urgency);
      if (payload.departmentId) prePatch.department_id = payload.departmentId;

      if (Object.keys(prePatch).length > 0) {
        const { error: patchErr } = await sb
          .from('appointments')
          .update(prePatch)
          .eq('id', id);
        if (patchErr) {
          console.warn('[API] triage pre-update warning:', patchErr);
        }
      }

      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      const validDoctorId = payload.doctorId && uuidRegex.test(payload.doctorId) ? payload.doctorId : null;

      const { data, error } = await sb.rpc('change_appointment_status', {
        p_appointment_id: id,
        p_new_status: 'confirmed',
        p_triage_note: payload.triageNote || null,
        p_doctor_id: validDoctorId
      });

      if (error) {
        console.error('[API] triageAppointment RPC error:', error);
        return { success: false, error: error.message };
      }
      return { success: true, data };
    },

    async updateStatus(id, status, reason = '') {
      const sb = getClient();
      const dbStatus = toDbStatus(status);

      const { data, error } = await sb.rpc('change_appointment_status', {
        p_appointment_id: id,
        p_new_status: dbStatus,
        p_triage_note: reason || null
      });

      if (error) {
        console.error('[API] updateStatus RPC error:', error);
        return { success: false, error: error.message };
      }
      return { success: true, data };
    }
  };
})();
