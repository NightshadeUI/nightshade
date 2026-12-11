import { EditSession } from '@flexent/stack-frontend';

interface Profile {
    name: string;
    email: string;
    location: string;
    weeklyGoal: number;
    photo?: File;
    mentions: boolean;
    digest: boolean;
}

export class ProfileEditor extends EditSession<Profile> {

    protected override clearAfterApply = false;

    private saved: Profile = {
        name: 'Mara Ellis',
        email: 'mara@example.com',
        location: 'Portland',
        weeklyGoal: 5,
        mentions: true,
        digest: false,
    };

    constructor() {
        super();
        this.open('mara', this.saved);
    }

    discardChanges() {
        this.reset('mara', this.saved);
    }

    protected copyDraft(profile: Profile) {
        return { ...profile };
    }

    protected draftsEqual(left: Profile, right: Profile) {
        return left.name === right.name && left.email === right.email && left.location === right.location &&
            left.weeklyGoal === right.weeklyGoal && left.photo === right.photo &&
            left.mentions === right.mentions && left.digest === right.digest;
    }

    protected override validateDraft(profile: Profile) {
        return Boolean(profile.name.trim() && profile.email.trim());
    }

    protected saveDraft(_key: string, submitted: Profile) {
        this.saved = submitted;
    }

}
