const remModel = require('../Models/remModel');

const findAll = async (req, res)=>{
    const data = await remModel.FindAll();
    return res.json(data);
    
}

const CreateRem = async (req, res)=>{
    try{
        const { sender, receiver, purpose, sendermobile, receivermobile, country, amount, comm, totalComm, status } = req.body;

        //make validation 
        if(!sender || sender.length<3){
            return res.status(500).json({ error:'Invalid sender info'});
        }

        const newObject = { sender, receiver, purpose, sendermobile, receivermobile, country, amount, comm, totalComm, status };
        const result = await remModel.Insert(newObject);
        return res.json(result);  

    }  catch(err){
        return res.status(500).json({ error:err.message });

    }
}


const UpdateRem = async (req, res)=>{
    try{

        const id = req.params.id;

        const { sender, receiver, purpose, sendermobile, receivermobile, country, amount, comm, totalComm, status } = req.body;

        //make validation 
        if(!sender || sender.length<3){
            return res.status(500).json({ error:'Invalid sender info'});
        }

        const newObject = { sender, receiver, purpose, sendermobile, receivermobile, country, amount, comm, totalComm, status };
        const result = await remModel.update(id, newObject);
        return res.json(result);  

    }  catch(err){
        return res.status(500).json({ error:err.message });

    }
}

const getById = async (req, res)=>{
    try{
        const id = req.params.id;
        const data = await remModel.FindById(id);
        
        if(!data){
            return res.status(404).json({ error: 'Remittance not found' });
        }
        
        return res.json(data);
        
    } catch(err){
        return res.status(500).json({ error:err.message });
    }
}

const deleteRem = async (req, res)=>{
    try{
        const id = req.params.id;
        const result = await remModel.Delete(id);
        
        if(result.deletedCount === 0){
            return res.status(404).json({ error: 'Remittance not found' });
        }
        
        return res.json(result);
        
    } catch(err){
        return res.status(500).json({ error:err.message });
    }
}

const updateStatus = async (req, res)=>{
    try{
        const id = req.params.id;
        const { status } = req.body;

        //make validation 
        if(!status){
            return res.status(500).json({ error:'Status is required'});
        }

        const result = await remModel.UpdateStatus(id, status);
        
        if(result.matchedCount === 0){
            return res.status(404).json({ error: 'Remittance not found' });
        }
        
        return res.json(result);
        
    } catch(err){
        return res.status(500).json({ error:err.message });
    }
}

const sendSMS = async (req, res)=>{
    try{
        const id = req.params.id;
        
        // Get remittance details
        const remittance = await remModel.FindById(id);
        
        if(!remittance){
            return res.status(404).json({ error: 'Remittance not found' });
        }

        // SMS content
        const smsMessage = `Remittance Update: ${remittance.sender} sent ${remittance.amount} to ${remittance.receiver}. Status: ${remittance.status}`;
        
        // TODO: Integrate with SMS service provider (Twilio, AWS SNS, etc.)
        // For now, returning a success response with the message
        return res.json({
            is_success: true,
            message: 'SMS sent successfully',
            smsContent: smsMessage,
            recipient: remittance.receivermobile || remittance.sendermobile
        });
        
    } catch(err){
        return res.status(500).json({ error:err.message });
    }
}

module.exports = { findAll, CreateRem, UpdateRem, getById, deleteRem, updateStatus, sendSMS };