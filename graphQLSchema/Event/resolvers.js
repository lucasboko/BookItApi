const EventModel = require('../../models/event')

const events = [
    { _id: 1, price: 250, position: { lat: 45.4854245, lng: -73.6080595 } },
    { _id: 1, price: 100, position: { lat: 45.4854095, lng: -73.5952492 } },
    { _id: 1, price: 175, position: { lat: 45.4880421, lng: -73.5837908 } },
    { _id: 1, price: 200, position: { lat: 45.4917576, lng: -73.5653587 } },
    { _id: 1, price: 150, position: { lat: 45.495157, lng: -73.565466 } },
    { _id: 1, price: 125, position: { lat: 45.5001806, lng: -73.5635992 } },
    { _id: 1, price: 160, position: { lat: 45.4992814, lng: -73.5682563 } },
]

module.exports = {

    events: () => {
        return EventModel.find({})
            .then(events => events.map(
                f => f.populate('_user')
            ))
    },
    event: async ({ _id }) => {

        const f = await EventModel.findOne({ _id })
        return f.populate('_user')

    },
    addEvent: async ({ eventInput }) => {

        // console.log(eventInput)

        const event = new EventModel({
            ...eventInput
        })

        try {
            event.save()
            .then(f => f)
            .catch(err => console.log(err))
        } catch (err){
            return {
                status: 200,
                ...event
            }
        }

        return {
            status: 200,
            ...event
        }

    },
    updateEvent: async ({ updateData }) => {

        const event = await EventModel.findOne({ _id: updateData._id })
        console.log('updateData - ', updateData)
        if (!event) {
            console.log('User not found')
        } else {
            if (updateData.arr.length) {
                console.log('is array')
                event[updateData.field] = [...updateData.arr]
            } else {
                console.log('is not array')
                user[updateData.field] =
                    updateData.field === 'password'
                        ? await bcrypt.hash(updateData.value, 12)
                        : updateData.value
            }

            return await event.save()
                .then(u => {
                    return {
                        status: 200,
                        ...u.toJSON()
                    }
                }).catch(err => console.log(err))

        }

    }

}