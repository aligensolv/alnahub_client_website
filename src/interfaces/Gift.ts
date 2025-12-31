enum GiftStatus {
    pending,
    claimed
}

enum GiftType {
    purchase,
    donation,
    friend
}

interface Gift{
    code: string
    status: GiftStatus
    type: GiftType
    created_at: string
}

export default Gift