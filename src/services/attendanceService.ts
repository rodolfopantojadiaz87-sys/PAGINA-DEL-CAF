import { requireSupabase } from '../lib/supabase'
import type { ProcessType } from '../types/records'

export interface RegisterSharedAttendanceInput {
  workspaceId: string
  personId?: string
  name: string
  nationality: string
  phone: string
  email: string
  process: ProcessType
  date: string
  dependentNames: string[]
}

export async function registerSharedAttendance(
  input: RegisterSharedAttendanceInput,
): Promise<string> {
  const { data, error } = await requireSupabase().rpc('register_attendance', {
    target_workspace_id: input.workspaceId,
    target_person_id: input.personId ?? null,
    person_full_name: input.name.trim(),
    person_nationality: input.nationality.trim(),
    person_phone: input.phone.trim(),
    person_email: input.email.trim(),
    target_process: input.process,
    target_attended_at: input.date,
    target_dependent_names: input.dependentNames,
  })
  if (error) throw error
  return data
}
