class PopupManager 
{
    constructor()
    {
        if(!PopupManager.instance)
        {
            this.listners = [];
            PopupManager.instance = this;
        }
        return PopupManager.instance;
    }

    subcribe(listner)
    {
        this.listners.push(listner);
    }

    unsubcribe(listner)
    {
        this.listners = this.listners.filter(l => l !== listner);
    }

    notify(popup)
    {
        this.listners.forEach(listner => listner(popup));
    }

    showPopup(message, type = "info", options = {})
    {
        this.notify({ show:true, message, type, ...options });
    }

    hidePopup()
    {
        this.notify({ show:false });
    }

    success(message, options)
    {
        this.showPopup(message, "success", options);
    }

    error(message, options)
    {
        this.showPopup(message, "error", options);
    }

    warning(message, options)
    {
        this.showPopup(message, "info", options);
    }

    confirm(message, onConfirm, onCancel)
    {
        this.showPopup(message, "confirm", { autoClose:false, onConfirm, onCancel })
    }

}

const instance = new PopupManager();
Object.freeze(instance);
export default instance;